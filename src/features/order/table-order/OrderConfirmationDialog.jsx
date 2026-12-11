import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const OrderConfirmationDialog = ({ onClick, tableOrderStatus }) => {
  const [open, setOpen] = useState(false);

  function handleConfirm() {
    onClick();
    setOpen(false);
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            disabled={!onClick}
            variant="outline"
            className="flex-[2] rounded-xl bg-green-300 py-6 text-sm font-semibold text-black hover:bg-green-600 hover:text-white transition  hover:shadow-md"
          >
            {tableOrderStatus === "pending"
              ? "Send to Kitchen"
              : tableOrderStatus === "ready"
                ? "Serve"
                : tableOrderStatus === "served"
                  ? "Served"
                  : "In Kitchen"}
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Yes.Confirm!
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default OrderConfirmationDialog;
