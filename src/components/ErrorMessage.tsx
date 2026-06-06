import type { PropsWithChildren } from "react";

const ErrorMessage = ({ children }: PropsWithChildren) => {
  return <p className="text-red-600 text-center font-bold text-xl p-0">{children}</p>;
};

export default ErrorMessage;
