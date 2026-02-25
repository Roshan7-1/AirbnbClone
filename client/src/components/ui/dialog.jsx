import * as Dialog from "@radix-ui/react-dialog";

export default function AppDialog({ trigger, children }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger>{trigger}</Dialog.Trigger>
      <Dialog.Content className="bg-white p-6 rounded-xl shadow-lg">
        {children}
      </Dialog.Content>
    </Dialog.Root>
  );
}