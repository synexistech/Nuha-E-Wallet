import { QrCode, Scan } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

export const QRPay = () => {
  const [showQRCode, setShowQRCode] = useState(false);

  return (
    <div className="rounded-2xl bg-gradient-card p-6 shadow-card backdrop-blur-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-secondary/10 p-3">
          <QrCode className="h-6 w-6 text-secondary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">QR Payment</h3>
          <p className="text-sm text-muted-foreground">Scan or show QR to pay</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Dialog open={showQRCode} onOpenChange={setShowQRCode}>
          <DialogTrigger asChild>
            <Button variant="default" className="flex flex-col gap-2 py-6">
              <QrCode className="h-5 w-5" />
              <span className="text-xs">Show QR</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>My QR Code</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center gap-4 py-6">
              {/* QR Code placeholder - in real app, use a QR library */}
              <div className="rounded-2xl bg-gradient-primary p-8">
                <div className="h-48 w-48 rounded-xl bg-primary-foreground p-4">
                  <div className="grid h-full w-full grid-cols-8 gap-1">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          Math.random() > 0.5 ? "bg-foreground" : "bg-background"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold">Nuha's Wallet</p>
                <p className="text-sm text-muted-foreground">Scan to send money</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button
          variant="secondary"
          className="flex flex-col gap-2 py-6"
          onClick={() => {
            // Simulate QR scanning - in real app, this would open camera
            alert("QR Scanner would open here. Feature coming soon!");
          }}
        >
          <Scan className="h-5 w-5" />
          <span className="text-xs">Scan QR</span>
        </Button>
      </div>
    </div>
  );
};
