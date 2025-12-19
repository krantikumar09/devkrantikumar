import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";


const ContactForm = () => {
  return (
    <form className="p-8 md:p-10 bg-neutral-100 rounded-[30px] space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="firstName">
            First Name<span className="text-primary-500">*</span>
          </Label>
          <Input type="text" id="firstName" placeholder="John" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">
            Last Name<span className="text-primary-500">*</span>
          </Label>
          <Input type="text" id="lastName" placeholder="Smith" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          Email<span className="text-primary-500">*</span>
        </Label>
        <Input type="email" id="email" placeholder="john@gmail.com" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">
          Message<span className="text-primary-500">*</span>
        </Label>
        <Textarea id="message" placeholder="Type your message here..." required />
      </div>

      <Button type="submit" className="w-full">Submit</Button>
    </form>
  );
};

export default ContactForm;
