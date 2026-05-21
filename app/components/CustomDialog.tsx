import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import Draggable from "react-draggable";

interface CustomDialogProps {
  Title: string;
  DialogInnerText?: string;
  children?: React.ReactNode;
  draggableRef: React.RefObject<HTMLDivElement | null>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  dialogClassName?: string;
  bodyClassName?: string;
}

const CustomDialog = ({
  draggableRef,
  open,
  setOpen,
  Title,
  DialogInnerText,
  children,
  dialogClassName = "sm:max-w-lg",
  bodyClassName = "items-center justify-center w-full h-full",
}: CustomDialogProps) => {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-10">
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <Draggable nodeRef={draggableRef} handle=".dialog-drag-handle">
            <div ref={draggableRef} className={`sm:my-8 sm:w-full ${dialogClassName}`}>
              <DialogPanel
                transition
                className="relative transform overflow  
                border-8 border-white pixel-frame 
              transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out 
              data-leave:duration-200 data-leave:ease-in data-closed:sm:translate-y-0 data-closed:sm:scale-95"
              >
                <div className="bg-black  ">
                  <div className="flex items-center justify-center h-full ">
                    <div className="w-full">
                      <DialogTitle
                        as="h3"
                        className="dialog-drag-handle cursor-move w-full text-base font-semibold text-black bg-white"
                      >
                        <div className="flex justify-between items-center">
                          <h2>{Title}</h2>
                          <button
                            type="button"
                            data-autofocus
                            onClick={() => setOpen(false)}
                            className=" text-black cursor-pointer"
                          >
                            X
                          </button>
                        </div>
                      </DialogTitle>
                      <div className={`flex flex-col p-4 ${bodyClassName}`} >
                      {DialogInnerText && (
                        <div className="my-4 w-full ">
                          <p className="text-sm text-center w-3/4 text-gray-400">
                            {DialogInnerText}
                          </p>
                        </div>
                      )}
                      {children}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-black py-3 flex justify-center">
                  <button
                    type="button"
                    data-autofocus
                    onClick={() => setOpen(false)}
                    className="border-4 border-white bg-white pixel-frame-sm text-black cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </DialogPanel>
            </div>
          </Draggable>
        </div>
      </div>
    </Dialog>
  );
};

export default CustomDialog;
