import { useCallback, useEffect, useRef, useState } from 'react';

const API_URL = 'https://open.spotify.com/embed/iframe-api/v1';
// How long to wait for sound before deciding that playback didn't start
const START_TIMEOUT_MS = 10000;
// Spotify can still report "playing" for a moment after a pause
const PAUSE_SETTLE_MS = 700;

let apiPromise = null;
function loadApi() {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement('script');
    script.src = API_URL;
    script.async = true;
    script.onerror = () => {
      script.remove();
      apiPromise = null;
      reject(new Error('Spotify player failed to load'));
    };
    document.body.append(script);
  });
  return apiPromise;
}

// Plays Spotify tracks through Spotify's own embedded player, which appears in `containerRef`.
// Nothing is requested from Spotify until the first play.
export default function useSpotify(trackId) {
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const controller = useRef(null);
  const hasStarted = useRef(false);
  const mounted = useRef(true);
  const wantsToPlay = useRef(false);
  const currentTrack = useRef(trackId);
  const heardSound = useRef(false);
  const pausedAt = useRef(0);
  const startTimer = useRef(null);

  const setPlaying = useCallback((value) => {
    wantsToPlay.current = value;
    setIsPlaying(value);
  }, []);

  const waitForSound = useCallback(() => {
    heardSound.current = false;
    clearTimeout(startTimer.current);
    startTimer.current = setTimeout(() => setPlaying(false), START_TIMEOUT_MS);
  }, [setPlaying]);

  const start = useCallback(async () => {
    hasStarted.current = true;
    try {
      const api = await loadApi();
      if (!mounted.current) return;
      const target = document.createElement('div');
      containerRef.current.replaceChildren(target);
      const uri = `spotify:track:${currentTrack.current}`;
      api.createController(target, { uri, width: '100%', height: 80 }, (created) => {
        if (!mounted.current) {
          created.destroy();
          return;
        }
        controller.current = created;
        created.addListener('ready', () => {
          if (wantsToPlay.current && !heardSound.current) created.play();
        });
        // Keep the record in step with Spotify's own play and pause buttons
        created.addListener('playback_update', ({ data }) => {
          if (!data.isPaused && data.position > 0) {
            if (Date.now() - pausedAt.current < PAUSE_SETTLE_MS) return;
            heardSound.current = true;
            clearTimeout(startTimer.current);
            setPlaying(true);
          } else if (data.isPaused && heardSound.current) {
            heardSound.current = false;
            setPlaying(false);
          }
        });
        // The song may have changed while the player was loading
        if (`spotify:track:${currentTrack.current}` !== uri) {
          created.loadUri(`spotify:track:${currentTrack.current}`);
        }
      });
    } catch {
      hasStarted.current = false;
      clearTimeout(startTimer.current);
      if (mounted.current) setPlaying(false);
    }
  }, [setPlaying]);

  const toggle = () => {
    const next = !wantsToPlay.current;
    setPlaying(next);
    if (next) {
      waitForSound();
      if (!hasStarted.current) start();
      else controller.current?.resume();
    } else {
      pausedAt.current = Date.now();
      heardSound.current = false;
      clearTimeout(startTimer.current);
      controller.current?.pause();
    }
  };

  // Changing the track keeps playing, or stays paused
  useEffect(() => {
    if (currentTrack.current === trackId) return;
    currentTrack.current = trackId;
    if (!controller.current) return;
    controller.current.loadUri(`spotify:track:${trackId}`);
    if (wantsToPlay.current) {
      waitForSound();
      controller.current.play();
    }
  }, [trackId, waitForSound]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(startTimer.current);
      controller.current?.destroy();
      controller.current = null;
      hasStarted.current = false;
    };
  }, []);

  return { containerRef, isPlaying, toggle };
}
