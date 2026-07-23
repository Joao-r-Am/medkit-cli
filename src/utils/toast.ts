import { useToast } from "primevue/usetoast";

const successToasty = (content: { title: string; msg: string }) => {
  const { msg, title } = content;
  useToast().add({
    severity: "success",
    styleClass: "text-dark-900",
    summary: title,
    detail: msg,
    life: 3000,
  });
};

const errorToasty = (content: { title: string; msg: string }, err: any) => {
  const { msg, title } = content;
  useToast().add({
    severity: "error",
    summary: title,
    styleClass: "text-dark-900",

    detail: msg,
    life: 3000,
  });
};

const warnToasty = (content: { title: string; msg: string }) => {
  const { msg, title } = content;
  useToast().add({
    severity: "warn",
    styleClass: "text-dark-900",

    summary: title,
    detail: msg,
    life: 3000,
  });
};

const infoToasty = (content: { title: string; msg: string }) => {
  const { msg, title } = content;
  useToast().add({
    severity: "info",
    summary: title,
    styleClass: "text-dark-900",

    detail: msg,
    life: 3000,
  });
};

const removeAll = () => {
  useToast().removeAllGroups();
};

const toasty = {
  successToasty,
  errorToasty,
  warnToasty,
  infoToasty,
  removeAll,
};

export default toasty;
