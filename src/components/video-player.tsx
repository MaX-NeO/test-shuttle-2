"use client"

import { useState, useRef, useEffect } from "react"
import { MuxPlayer } from "@mux/mux-player-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  SkipBack, 
  SkipForward,
  Clock,
  CheckCircle
} from "lucide-react"

interface VideoPlayerProps {
  playbackId: string
  title: string
  description?: string
  duration?: number
  onProgress?: (progress: number) => void
  onComplete?: () => void
  autoPlay?: boolean
}

export function VideoPlayer({ 
  playbackId, 
  title, 
  description, 
  duration, 
  onProgress, 
  onComplete,
  autoPlay = false 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)
  const [progress, setProgress] = useState(0)
  const playerRef = useRef<any>(null)

  useEffect(() => {
    const player = playerRef.current
    if (!player) return

    const handleTimeUpdate = () => {
      const time = player.currentTime
      setCurrentTime(time)
      const newProgress = duration ? (time / duration) * 100 : 0
      setProgress(newProgress)
      onProgress?.(newProgress)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      onComplete?.()
    }

    player.addEventListener("timeupdate", handleTimeUpdate)
    player.addEventListener("ended", handleEnded)

    return () => {
      player.removeEventListener("timeupdate", handleTimeUpdate)
      player.removeEventListener("ended", handleEnded)
    }
  }, [duration, onProgress, onComplete])

  const togglePlay = () => {
    const player = playerRef.current
    if (player) {
      if (isPlaying) {
        player.pause()
      } else {
        player.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    const player = playerRef.current
    if (player) {
      player.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (newVolume: number) => {
    const player = playerRef.current
    if (player) {
      player.volume = newVolume
      setVolume(newVolume)
      setIsMuted(newVolume === 0)
    }
  }

  const skip = (seconds: number) => {
    const player = playerRef.current
    if (player) {
      player.currentTime = Math.max(0, Math.min(duration || 0, player.currentTime + seconds))
    }
  }

  const toggleFullscreen = () => {
    const player = playerRef.current
    if (player) {
      if (player.requestFullscreen) {
        player.requestFullscreen()
      }
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            {description && (
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
            )}
          </div>
          {duration && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(duration)}
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="relative">
          <MuxPlayer
            ref={playerRef}
            playbackId={playbackId}
            autoPlay={autoPlay}
            muted={isMuted}
            volume={volume}
            className="w-full aspect-video"
            style={{ aspectRatio: "16/9" }}
          />
          
          {/* Custom Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="space-y-3">
              {/* Progress Bar */}
              <div className="space-y-1">
                <Progress value={progress} className="h-1" />
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span>{formatTime(currentTime)}</span>
                  <span>{duration ? formatTime(duration) : "Loading..."}</span>
                </div>
              </div>
              
              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 text-white hover:text-white hover:bg-white/20"
                    onClick={() => skip(-10)}
                  >
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 text-white hover:text-white hover:bg-white/20"
                    onClick={togglePlay}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 text-white hover:text-white hover:bg-white/20"
                    onClick={() => skip(10)}
                  >
                    <SkipForward className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex items-center gap-2 ml-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-white hover:text-white hover:bg-white/20"
                      onClick={toggleMute}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                      className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
                
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-white hover:text-white hover:bg-white/20"
                  onClick={toggleFullscreen}
                >
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}