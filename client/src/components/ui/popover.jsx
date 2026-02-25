import * as Popover from "@radix-ui/react-popover";

export default function PopOver({ trigger, children }) {
  return (
    <Popover.Root>
      <Popover.Trigger>{trigger}</Popover.Trigger>
      <Popover.Content className="bg-white shadow-lg p-4 rounded-xl">
        {children}
      </Popover.Content>
    </Popover.Root>
  );
}