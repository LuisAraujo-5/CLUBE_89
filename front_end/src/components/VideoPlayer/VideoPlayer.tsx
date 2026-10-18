import React, { useState, useRef } from 'react';
import './VideoPlayer.css';
import { ShieldAlert, Volume2, Volume1, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  youtubeVideoId: string;
  title: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ youtubeVideoId, title }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [volume, setVolume] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // REGRA #9: Player configurado com modestbranding=1&controls=1&rel=0&enablejsapi=1
  const embedUrl = `https://www.youtube.com/embed/${youtubeVideoId}?modestbranding=1&controls=1&rel=0&autoplay=1&enablejsapi=1`;

  const sendPostMessage = (func: string, args: any[] = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );
    }
  };

  const handleVolumeChange = (newVal: number) => {
    setVolume(newVal);
    if (newVal === 0) {
      setIsMuted(true);
      sendPostMessage('mute');
    } else {
      if (isMuted) {
        setIsMuted(false);
        sendPostMessage('unmute');
      }
      sendPostMessage('setVolume', [newVal]);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      sendPostMessage('unmute');
      sendPostMessage('setVolume', [volume > 0 ? volume : 100]);
    } else {
      setIsMuted(true);
      sendPostMessage('mute');
    }
  };

  return (
    <div className="c89-player-wrapper">
      <iframe
        ref={iframeRef}
        className="c89-player-iframe"
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />

      <div className="c89-player-overlay-bar">
        <div className="c89-player-protection-overlay">
          <ShieldAlert size={12} color="#81D8D0" />
          CLUBE 89 Player Protegido
        </div>

        <div className="c89-player-volume-widget">
          <button
            className="c89-volume-btn"
            onClick={toggleMute}
            title={isMuted ? "Ativar som" : "Desativar som"}
            type="button"
          >
            {isMuted || volume === 0 ? (
              <VolumeX size={15} color="#F87171" />
            ) : volume < 50 ? (
              <Volume1 size={15} color="#81D8D0" />
            ) : (
              <Volume2 size={15} color="#81D8D0" />
            )}
          </button>

          <input
            type="range"
            className="c89-volume-slider"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            title={`Volume: ${isMuted ? 0 : volume}%`}
          />
          <span className="c89-volume-text">{isMuted ? '0%' : `${volume}%`}</span>
        </div>
      </div>
    </div>
  );
};

