import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import React, { useEffect, useRef, useState } from "react";
import Draggable, { type DraggableData, type DraggableEvent } from "react-draggable";

interface MovingCustomDialogProps {
  Title: string;
  DialogInnerText?: string;
  children?: React.ReactNode;
  draggableRef: React.RefObject<HTMLDivElement | null>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  autoMove?: boolean;
}

const MovingCustomDialog = ({
  draggableRef,
  open,
  setOpen,
  Title,
  DialogInnerText,
  children,
  autoMove = true,
}: MovingCustomDialogProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 1.2, y: -2.5 });
  const positionRef = useRef(position);
  const draggingRef = useRef(false);

  useEffect(() => {
    positionRef.current = position;
  }, [position]);

  useEffect(() => {
    if (!open || !autoMove) {
      return;
    }

    let animationFrame = 0;

    const moveDialog = () => {
      if (!draggingRef.current) {
        const dialogBounds = draggableRef.current?.getBoundingClientRect();
        const dialogWidth = dialogBounds?.width ?? 0;
        const dialogHeight = dialogBounds?.height ?? 0;
        const margin = 16;
        const travelX = Math.max((window.innerWidth - dialogWidth) / 2 - margin, 0);
        const travelY = Math.max((window.innerHeight - dialogHeight) / 2 - margin, 0);
        const minX = -travelX;
        const maxX = travelX;
        const minY = -travelY;
        const maxY = travelY;
        const randomPush = 0.12;
        const maxSpeed = 3;
        const nextVelocity = {
          x: velocityRef.current.x + (Math.random() - 0.5) * randomPush,
          y: velocityRef.current.y + (Math.random() - 0.5) * randomPush,
        };
        const speed = Math.hypot(nextVelocity.x, nextVelocity.y);

        if (speed > maxSpeed) {
          nextVelocity.x = (nextVelocity.x / speed) * maxSpeed;
          nextVelocity.y = (nextVelocity.y / speed) * maxSpeed;
        }

        const nextPosition = {
          x: positionRef.current.x + nextVelocity.x,
          y: positionRef.current.y + nextVelocity.y,
        };

        if (nextPosition.x <= minX || nextPosition.x >= maxX) {
          nextVelocity.x *= -0.9;
          nextPosition.x = Math.min(Math.max(nextPosition.x, minX), maxX);
        }

        if (nextPosition.y <= minY || nextPosition.y >= maxY) {
          nextVelocity.y *= -0.75;
          nextPosition.y = Math.min(Math.max(nextPosition.y, minY), maxY);
        }

        velocityRef.current = nextVelocity;
        positionRef.current = nextPosition;
        setPosition(nextPosition);
      }

      animationFrame = requestAnimationFrame(moveDialog);
    };

    animationFrame = requestAnimationFrame(moveDialog);

    return () => cancelAnimationFrame(animationFrame);
  }, [autoMove, draggableRef, open]);

  const handleDrag = (_event: DraggableEvent, data: DraggableData) => {
    const nextPosition = { x: data.x, y: data.y };
    positionRef.current = nextPosition;
    setPosition(nextPosition);
  };

  const handleStart = () => {
    draggingRef.current = true;
  };

  const handleStop = (_event: DraggableEvent, data: DraggableData) => {
    draggingRef.current = false;
    const nextPosition = { x: data.x, y: data.y };
    positionRef.current = nextPosition;
    setPosition(nextPosition);
    velocityRef.current = {
      x: Math.random() > 0.5 ? 1.6 : -1.6,
      y: Math.random() > 0.5 ? 1.6 : -1.6,
    };
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-10">
      <div className="fixed inset-0 z-10 w-screen overflow-hidden">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <Draggable
            nodeRef={draggableRef}
            handle=".dialog-drag-handle"
            position={position}
            onStart={handleStart}
            onDrag={handleDrag}
            onStop={handleStop}
          >
            <div ref={draggableRef} className="sm:my-8 sm:w-full sm:max-w-lg">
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
                      <div className="flex flex-col items-center justify-center w-full h-full p-4">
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

export default MovingCustomDialog;
