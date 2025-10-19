import { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const QuickActions = () => {
  const [sendDialogOpen, setSendDialogOpen] = useState(false);
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSend = () => {
    if (!recipient || !amount) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Simulate sending money
    toast({
      title: "Money Sent!",
      description: `Successfully sent RM${amount} to ${recipient}`,
    });

    setSendDialogOpen(false);
    setRecipient("");
    setAmount("");
    setMessage("");
  };

  const handleRequest = () => {
    if (!recipient || !amount) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Simulate requesting money
    toast({
      title: "Request Sent!",
      description: `Request for RM${amount} sent to ${recipient}`,
    });

    setRequestDialogOpen(false);
    setRecipient("");
    setAmount("");
    setMessage("");
  };

  const handleAdd = () => {
    if (!amount) {
      toast({
        title: "Error",
        description: "Please enter an amount",
        variant: "destructive",
      });
      return;
    }

    // Simulate adding money
    toast({
      title: "Money Added!",
      description: `RM${amount} has been added to your wallet`,
    });

    setAddDialogOpen(false);
    setAmount("");
  };

  const actions = [
    {
      icon: ArrowUpRight,
      label: "Send",
      variant: "default" as const,
      onClick: () => setSendDialogOpen(true)
    },
    {
      icon: ArrowDownLeft,
      label: "Request",
      variant: "secondary" as const,
      onClick: () => setRequestDialogOpen(true)
    },
    {
      icon: Plus,
      label: "Add",
      variant: "gradient" as const,
      onClick: () => setAddDialogOpen(true)
    },
  ];

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            size="lg"
            className="flex flex-col gap-2 py-6"
            onClick={action.onClick}
          >
            <action.icon className="h-6 w-6" />
            <span className="text-sm font-semibold">{action.label}</span>
          </Button>
        ))}
      </div>

      {/* Send Money Dialog */}
      <Dialog open={sendDialogOpen} onOpenChange={setSendDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Money</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="send-recipient">Recipient</Label>
              <Input
                id="send-recipient"
                placeholder="Enter email or phone number"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="send-amount">Amount (RM)</Label>
              <Input
                id="send-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="send-message">Message (Optional)</Label>
              <Textarea
                id="send-message"
                placeholder="Add a note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <Button onClick={handleSend} className="w-full">
              Send Money
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Request Money Dialog */}
      <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Money</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="request-recipient">From</Label>
              <Input
                id="request-recipient"
                placeholder="Enter email or phone number"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="request-amount">Amount (RM)</Label>
              <Input
                id="request-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="request-message">Message (Optional)</Label>
              <Textarea
                id="request-message"
                placeholder="Add a note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <Button onClick={handleRequest} className="w-full">
              Request Money
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Money Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Money</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="add-amount">Amount (RM)</Label>
              <Input
                id="add-amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Add money to your wallet using:</p>
              <ul className="mt-2 space-y-1">
                <li>• Bank transfer</li>
                <li>• Credit/Debit card</li>
                <li>• Online banking</li>
              </ul>
            </div>
            <Button onClick={handleAdd} className="w-full">
              Add Money
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
