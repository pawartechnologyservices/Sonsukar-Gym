import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FirebaseService } from "@/hooks/useFirebaseServices";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceModalProps {
  service: FirebaseService | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceModal = ({ service, isOpen, onClose }: ServiceModalProps) => {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  if (!service) return null;

  const allMedia = [
    ...service.images.map((url) => ({ type: 'image' as const, url })),
    ...service.videos.map((url) => ({ type: 'video' as const, url })),
  ];

  const hasMedia = allMedia.length > 0;
  const currentMedia = allMedia[currentMediaIndex];

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % allMedia.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">
            {service.title}
          </DialogTitle>
        </DialogHeader>

        {hasMedia && (
          <div className="relative w-full aspect-video bg-secondary rounded-lg overflow-hidden">
            {currentMedia.type === 'image' ? (
              <img
                src={currentMedia.url}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <video
                src={currentMedia.url}
                controls
                className="w-full h-full object-cover"
              />
            )}

            {allMedia.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                  onClick={prevMedia}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                  onClick={nextMedia}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {allMedia.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentMediaIndex ? 'bg-primary' : 'bg-white/50'
                      }`}
                      onClick={() => setCurrentMediaIndex(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {!hasMedia && (
          <div className="w-full aspect-video bg-secondary rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">No media available</p>
          </div>
        )}

        <div className="mt-4">
          <p className="text-muted-foreground">{service.description}</p>
        </div>

        {/* Thumbnail gallery */}
        {allMedia.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-4">
            {allMedia.map((media, index) => (
              <button
                key={index}
                onClick={() => setCurrentMediaIndex(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                  index === currentMediaIndex ? 'border-primary' : 'border-transparent'
                }`}
              >
                {media.type === 'image' ? (
                  <img
                    src={media.url}
                    alt={`${service.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <video
                    src={media.url}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;
