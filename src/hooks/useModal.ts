import emitter from "../utils/bus";

const EVENT_NAME = "modal:toggle";
type ModalPayload = {
  status: boolean;
  [key: string]: unknown;
};
type ModalListener = (payload?: ModalPayload) => void;

export default function useModal() {
  function open(payload: Record<string, unknown> = {}) {
    console.log(payload);
    emitter.emit(EVENT_NAME, { status: true, ...payload });
  }

  function close(payload: Record<string, unknown> = {}) {
    console.log("Closing modal with payload:", payload);
    emitter.emit(EVENT_NAME, { status: false, ...payload });
  }

  function listen(fn: ModalListener) {
    emitter.on(EVENT_NAME, fn);
  }

  function off(fn: ModalListener) {
    emitter.off(EVENT_NAME, fn);
  }

  return { open, close, listen, off };
}
