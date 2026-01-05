import toast from "react-hot-toast";

import ToastNotification from "./ToastNotification";


export const showMessageNotification = (message) => {
  toast.custom((t) => <ToastNotification message={message} toastInstance={t} />, {
    duration: 5000,
  });
};
