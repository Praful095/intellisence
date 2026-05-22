"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { addSubscription } from "@/actions/inventory.actions";

export function AddSubscriptionDialog() {
  const [open, setOpen] = useState(false);

  // This function intercepts the form submission, runs our Server Action,
  // and closes the dialog modal upon success!
  async function handleAction(formData: FormData) {
    await addSubscription(formData);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* @ts-expect-error - asChild is valid for Radix UI but TS is missing the type */}
      <DialogTrigger asChild>
        <div
          role="button"
          tabIndex={0}
          className="bg-zinc-900 text-white hover:bg-zinc-800 inline-flex cursor-pointer items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2"
        >
          <Plus className="mr-2 h-4 w-4" /> Add Subscription
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Subscription</DialogTitle>
          <DialogDescription>
            Enter the details of the newly discovered software.
          </DialogDescription>
        </DialogHeader>
        <form action={handleAction} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label
              htmlFor="app_name"
              className="text-right text-sm font-medium text-zinc-700"
            >
              App Name
            </label>
            <Input
              id="app_name"
              name="app_name"
              placeholder="e.g., Salesforce"
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label
              htmlFor="category"
              className="text-right text-sm font-medium text-zinc-700"
            >
              Category
            </label>
            <Input
              id="category"
              name="category"
              placeholder="e.g., CRM"
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label
              htmlFor="seats"
              className="text-right text-sm font-medium text-zinc-700"
            >
              Total Seats
            </label>
            <Input
              id="seats"
              name="seats"
              type="number"
              placeholder="e.g., 25"
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label
              htmlFor="monthly_cost"
              className="text-right text-sm font-medium text-zinc-700"
            >
              Monthly $
            </label>
            <Input
              id="monthly_cost"
              name="monthly_cost"
              type="number"
              step="0.01"
              placeholder="e.g., 1250.00"
              className="col-span-3"
              required
            />
          </div>
          <div className="flex justify-end mt-4">
            <Button
              type="submit"
              className="bg-zinc-900 text-white hover:bg-zinc-800"
            >
              Save to Inventory
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
