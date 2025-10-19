import { MapPin, Navigation, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const GPSTracker = () => {
  const [locationShared, setLocationShared] = useState(false);

  const shareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationShared(true);
          // In a real app, this would send location to parents
          console.log("Location:", position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-card p-6 shadow-card backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-accent/10 p-3">
          <MapPin className="h-6 w-6 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">Parent GPS Tracker</h3>
          <p className="text-sm text-muted-foreground">
            {locationShared ? "Location shared with parents" : "Share your location with parents"}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {locationShared ? (
          <div className="rounded-xl bg-accent/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium text-accent">Location Active</span>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                <span>Last updated: Just now</span>
              </div>
              <p className="text-xs">Your parents can see your current location</p>
            </div>
          </div>
        ) : (
          <Button 
            onClick={shareLocation} 
            variant="gradient" 
            className="w-full"
          >
            <MapPin className="h-4 w-4" />
            Share Location
          </Button>
        )}
      </div>
    </div>
  );
};
