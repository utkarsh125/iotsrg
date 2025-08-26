"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { useEffect, useState } from "react"

import Image from "next/image"

interface GalleryImage {
  path: string
  name: string
}

interface GalleryEvent {
  eventName: string
  displayName: string
  images: GalleryImage[]
}

export default function GalleryPage() {
  const [events, setEvents] = useState<GalleryEvent[]>([])
  const [isFetching, setIsFetching] = useState(true)
  const [loadedCount, setLoadedCount] = useState(0)
  const [allLoaded, setAllLoaded] = useState(false)

  const [modalIndex, setModalIndex] = useState<number | null>(null)
  const [modalEventIndex, setModalEventIndex] = useState<number | null>(null)
  const [imgLoaded, setImgLoaded] = useState(false)

  const totalImageCount = events.reduce((sum, event) => sum + event.images.length, 0)

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        const eventList = data.events || []
        setEvents(eventList)
        setIsFetching(false)
        
        if (eventList.length === 0) {
          setAllLoaded(true)
        } else {
          eventList.forEach((event: GalleryEvent) => {
            event.images.forEach((img: GalleryImage) => {
              const loader = new window.Image()
              loader.src = img.path
              loader.onload = loader.onerror = () => {
                setLoadedCount((c) => c + 1)
              }
            })
          })
        }
      })
      .catch(() => {
        setEvents([])
        setIsFetching(false)
        setAllLoaded(true)
      })
  }, [])

  useEffect(() => {
    if (!isFetching && totalImageCount > 0 && loadedCount >= totalImageCount) {
      setAllLoaded(true)
    }
  }, [loadedCount, isFetching, totalImageCount])

  useEffect(() => {
    if (modalIndex !== null) setImgLoaded(false)
  }, [modalIndex])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalIndex !== null && modalEventIndex !== null) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          showPrev()
        } else if (e.key === 'ArrowRight') {
          e.preventDefault()
          showNext()
        } else if (e.key === 'Escape') {
          e.preventDefault()
          closeModal()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalIndex, modalEventIndex])

  const openModal = (eventIdx: number, imgIdx: number) => {
    setModalEventIndex(eventIdx)
    setModalIndex(imgIdx)
  }

  const closeModal = () => {
    setModalIndex(null)
    setModalEventIndex(null)
  }

  const showPrev = () => {
    if (modalEventIndex === null || modalIndex === null) return
    
    const currentEvent = events[modalEventIndex]
    if (modalIndex > 0) {
      setModalIndex(modalIndex - 1)
    } else {
      const prevEventIdx = modalEventIndex - 1
      if (prevEventIdx >= 0) {
        setModalEventIndex(prevEventIdx)
        setModalIndex(events[prevEventIdx].images.length - 1)
      }
    }
  }

  const showNext = () => {
    if (modalEventIndex === null || modalIndex === null) return
    
    const currentEvent = events[modalEventIndex]
    if (modalIndex < currentEvent.images.length - 1) {
      setModalIndex(modalIndex + 1)
    } else {
      const nextEventIdx = modalEventIndex + 1
      if (nextEventIdx < events.length) {
        setModalEventIndex(nextEventIdx)
        setModalIndex(0)
      }
    }
  }

  if (!allLoaded) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-background via-background to-background/50 backdrop-blur-sm">
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
          <motion.div
            className="relative h-16 w-16 border-4 border-primary/30 border-t-primary rounded-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container py-16 space-y-12">
      {events.length === 0 ? (
        <div className="text-center py-16 bg-muted/30 rounded-lg">
          <h2 className="text-2xl font-medium mb-4">No events yet</h2>
          <p className="text-muted-foreground">
            Add event folders with images to the /public/gallery folder to see them here.
          </p>
        </div>
      ) : (
        events.map((event, eventIdx) => (
          <motion.section
            key={event.eventName}
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: eventIdx * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">{event.displayName}</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
              <p className="text-muted-foreground">
                {event.images.length} {event.images.length === 1 ? 'image' : 'images'}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {event.images.map((img, imgIdx) => (
                <motion.div
                  key={imgIdx}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: imgIdx * 0.05 }}
                  viewport={{ once: true }}
                  onClick={() => openModal(eventIdx, imgIdx)}
                >
                  <div className="relative aspect-square rounded-lg overflow-hidden border shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={img.path || "/placeholder.svg"}
                      alt={img.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))
      )}

      <AnimatePresence>
        {modalIndex !== null && modalEventIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative w-full max-w-5xl mx-4 h-full max-h-[90vh] flex flex-col"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative flex-1 bg-gradient-to-br from-background/10 to-background/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={closeModal}
                    className="p-3 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-200 hover:scale-110"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                <div className="relative w-full h-full p-4">
                  {!imgLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <div className="absolute inset-0 bg-white/20 rounded-full blur-lg animate-pulse" />
                        <motion.div
                          className="relative h-12 w-12 border-4 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        />
                      </motion.div>
                    </div>
                  )}
                  <Image
                    src={events[modalEventIndex].images[modalIndex].path || "/placeholder.svg"}
                    alt={events[modalEventIndex].images[modalIndex].name}
                    fill
                    className={`object-contain transition-all duration-500 ${
                      imgLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    }`}
                    onLoadingComplete={() => setImgLoaded(true)}
                  />
                </div>

                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <button
                    onClick={showPrev}
                    className="p-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-200 hover:scale-110"
                  >
                    <ArrowLeft className="w-6 h-6 text-white" />
                  </button>
                </div>

                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <button
                    onClick={showNext}
                    className="p-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-200 hover:scale-110"
                  >
                    <ArrowRight className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <div className="bg-black/50 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                  <div className="text-center">
                    <p className="text-white font-medium text-lg">{events[modalEventIndex].displayName}</p>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <p className="text-white/70 text-sm">
                        {modalIndex + 1} of {events[modalEventIndex].images.length}
                      </p>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <p className="text-white/70 text-sm">
                        {events[modalEventIndex].images[modalIndex].name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}