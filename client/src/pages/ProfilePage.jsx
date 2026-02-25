import { useUser } from "../providers/UserProvider";

export default function ProfilePage() {
  const { user } = useUser();

  return (
    <div className="text-center mt-10">
      Logged in as {user?.name}
    </div>
  );
}