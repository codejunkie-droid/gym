import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL !== undefined ? process.env.REACT_APP_BACKEND_URL : "http://localhost:8001";

export default function BookingModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'general_fitness'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, goal: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send to backend
      await axios.post(`${BACKEND_URL}/api/leads`, formData);

      toast.success("Booking Request Sent!", {
        description: "We will contact you shortly to confirm your trial.",
      });

      setFormData({ name: '', phone: '', email: '', goal: 'general_fitness' });
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong.", {
        description: "Please try again later or call us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-brand-dark">Start Your Fitness Journey</DialogTitle>
          <DialogDescription>
            Book your free trial session at Zurich Fitness today.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-right sr-only">Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="Full Name"
              className="col-span-3 h-12 rounded-xl"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone" className="text-right sr-only">Phone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Phone Number"
              className="col-span-3 h-12 rounded-xl"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email" className="text-right sr-only">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Email Address (Optional)"
              className="col-span-3 h-12 rounded-xl"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="goal" className="text-right sr-only">Goal</Label>
            <Select onValueChange={handleSelectChange} defaultValue={formData.goal}>
              <SelectTrigger className="w-full h-12 rounded-xl">
                <SelectValue placeholder="Select your goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight_loss">Weight Loss</SelectItem>
                <SelectItem value="muscle_building">Muscle Building</SelectItem>
                <SelectItem value="general_fitness">General Fitness</SelectItem>
                <SelectItem value="personal_training">Personal Training</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-primary text-brand-dark hover:bg-brand-hover hover:text-white h-12 rounded-full font-bold mt-2"
            disabled={loading}
          >
            {loading ? "Sending..." : "Book Free Trial"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
