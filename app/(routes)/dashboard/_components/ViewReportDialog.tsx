import React from "react";
import moment from "moment";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Make sure SessionDetail type is imported or defined
type SessionDetail = {
  createdOn: string | Date;
  note?: string;
  selectedDoctor?: { specialist: string };
  id?: string;
  title?: string;
  description?: string;
  date?: string;
};

type Props = {
  record: SessionDetail;
};

function ViewReportDialog({ record }: Props) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="link" size="sm">
          View Report
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle asChild>
            <h2 className="text-center text-4xl">
              Medical AI Voice Agent Report
            </h2>
          </DialogTitle>
          <DialogDescription asChild>
            <div className="mt-10">
              <h2 className="font-bold text-blue-500 text-lg">Video Info:</h2>
              <div className="grid grid-cols-2 gap-4">
                <h2>
                  <span className="font-bold">Doctor Specialization:</span>{" "}
                  {record.selectedDoctor?.specialist || "N/A"}
                </h2>
                <h2>
                  <span className="font-bold">Consult Date:</span>{" "}
                  {record.createdOn
                    ? moment(new Date(record.createdOn)).fromNow()
                    : "N/A"}
                </h2>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default ViewReportDialog;
