"use client";
import { useEffect, useRef } from "react";
import { Button } from "../button";
import { CloseIcon } from "../icons";

interface Props {
  open: boolean;
  canCancel?: boolean;
  cancelFn?: () => void;
  primaryFnText?: string;
  primaryFn?: () => void;
  secondaryFn?: () => void;
  secondaryFnText?: string;
  content?: React.ReactNode;
  titleContent?: React.ReactNode;
}

export const Modal: React.FC<Props> = (props) => {
  const {
    open,
    canCancel = false,
    cancelFn,
    primaryFn,
    primaryFnText,
    secondaryFn,
    secondaryFnText,
    titleContent,
    content,
  } = props;

  const modalContentRef = useRef<HTMLDivElement>(null);

  // simple useEffect to capture ESC key to close the modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        if (canCancel && cancelFn) {
          cancelFn();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, cancelFn, canCancel]);

  // useEffect to capture clicks outside the modal content area.
  // This effect runs when the `open`, `canCancel`, or `cancelFn` props change.
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      // Check if the modal is open, cancellation is allowed,
      // the modal content ref is attached to an element,
      // AND the clicked element is NOT inside the modal content area.
      if (
        open &&
        canCancel &&
        modalContentRef.current &&
        !modalContentRef.current.contains(event.target as Node)
      ) {
        // If all conditions are met and a cancel function is provided, call it.
        if (cancelFn) {
          cancelFn();
        }
      }
    };

    // Add the mousedown event listener to the document.
    // Using 'mousedown' can sometimes feel more responsive than 'click'.
    document.addEventListener("mousedown", handleOutsideClick);

    // Clean up the event listener when the component unmounts or dependencies change.
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [open, canCancel, cancelFn]); // Dependencies for the effect

  // If the modal is not open, return null to render nothing.

  if (!open) return null;

  return (
    // /* Frame 1 */

    // /* Auto layout */
    // display: flex;
    // flex-direction: column;
    // justify-content: space-between;
    // align-items: center;
    // padding: 0px 21px 0px 17px;
    // gap: 65px;

    // position: absolute;
    // width: 275px;
    // height: 400px;
    // left: calc(50% - 275px/2 + 0.5px);
    // top: calc(50% - 400px/2 - 73px);
    //
    //
    // border-image-source: linear-gradient(180deg, #55A9DE 0%, rgba(46, 91, 120, 0.47) 100%);

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div
        className="bg-background relative flex flex-col gap-y-10 px-5 py-12 shadow-[0px_16px_22.8px_rgba(0,0,0,0.25)] md:mx-3 md:max-w-[500px] md:rounded-lg lg:max-w-[614px] lg:min-w-[500px] border-2 border-red-500
        [border-image:linear-gradient(180deg,#55A9DE_0%,rgba(46,91,120,0.47)_100%)]
        "
        style={{
          border: "2px solid transparent",
          borderRadius: "20px",
          backgroundImage: `
            linear-gradient(#fff, #fff),
            linear-gradient(180deg, #55A9DE 0%, rgba(46, 91, 120, 0.47) 100%)
          `,
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
        }}
        ref={modalContentRef} // Attach the ref here
        onClick={(e) => e.stopPropagation()}
        role="presentation"
      >
        {titleContent && (
          <div className="flex flex-row items-center justify-between rounded-t-lg bg-yellow-400 p-2">
            {titleContent}
          </div>
        )}
        {canCancel && (
          <button
            className="absolute top-10 right-10 cursor-pointer"
            onClick={() => {
              if (cancelFn) {
                cancelFn();
              }
            }}
          >
            <CloseIcon />
          </button>
        )}

        <div className="flex flex-1 flex-col items-center justify-center p-4 text-center text-base">
          {content}
        </div>

        {(secondaryFnText || primaryFnText) && (
          <div className="flex items-center justify-center gap-x-8">
            {secondaryFn && (
              // <button
              //   onClick={secondaryFn}
              //   id="cancelBtn"
              //   className="mx-2 my-2 h-11 w-36 cursor-pointer rounded-md border-none bg-red-500 text-lg text-white"
              // >
              //   {secondaryFnText}
              // </button>
              <Button
                text={secondaryFnText ?? ""}
                variant="outline"
                size="sm"
                onClick={secondaryFn}
                className="px-12"
              />
            )}
            {primaryFn && (
              <Button
                text={primaryFnText ?? ""}
                variant="primary"
                size="sm"
                onClick={primaryFn}
                className="px-12"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
