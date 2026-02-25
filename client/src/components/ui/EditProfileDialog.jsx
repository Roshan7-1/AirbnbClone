import { useRef, useState } from "react";
import { toast } from "react-toastify";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

import { Loader2, PenSquare, Upload } from "lucide-react";
import { useAuth } from "../../../hooks";

const EditProfileDialog = () => {
  const { user, setUser, uploadPicture, updateUser } = useAuth();

  const uploadRef = useRef(null);

  const [picture, setPicture] = useState("");
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({
    name: user?.name || "",
    password: "",
    confirm_password: "",
  });

  // open file picker
  const handleImageClick = () => {
    uploadRef.current.click();
  };

  // store selected image
  const handlePictureChange = (e) => {
    const file = e.target.files[0];
    setPicture(file);
  };

  // form input handler
  const handleUserData = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // save changes
  const handleSaveChanges = async () => {
    setLoading(true);

    const { name, password, confirm_password } = userData;

    // validation
    if (name.trim() === "") {
      setLoading(false);
      return toast.error("Name can't be empty");
    }

    if (password && password !== confirm_password) {
      setLoading(false);
      return toast.error("Passwords don't match");
    }

    try {
      let pictureUrl = user?.picture || "";

      // upload new image if selected
      if (picture) {
        pictureUrl = await uploadPicture(picture);
      }

      const updatedUser = await updateUser({
        name,
        password,
        picture: pictureUrl,
      });

      setUser(updatedUser);
      toast.success("Profile updated successfully ✅");
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-600">
          <PenSquare className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px]">

        {/* PROFILE IMAGE */}
        <div className="flex justify-center">
          <div className="relative h-40 w-40 cursor-pointer overflow-hidden rounded-full">
            <div
              className="absolute flex h-full w-full items-center justify-center bg-black/40"
              onClick={handleImageClick}
            >
              <Upload height={50} width={50} color="#e4e6e6" />
            </div>

            <input
              type="file"
              className="hidden"
              ref={uploadRef}
              onChange={handlePictureChange}
            />

            <Avatar className="h-full w-full">
              <AvatarImage
                src={
                  picture
                    ? URL.createObjectURL(picture)
                    : user?.picture
                }
              />
            </Avatar>
          </div>
        </div>

        {/* NAME */}
        <div className="space-y-2">
          <Label>Name</Label>
          <Input
            name="name"
            value={userData.name}
            onChange={handleUserData}
          />
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <Label>New Password</Label>
          <Input
            type="password"
            name="password"
            value={userData.password}
            onChange={handleUserData}
          />
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-2">
          <Label>Confirm Password</Label>
          <Input
            type="password"
            name="confirm_password"
            value={userData.confirm_password}
            onChange={handleUserData}
          />
        </div>

        {/* SAVE BUTTON */}
        <Button
          onClick={handleSaveChanges}
          disabled={loading}
          className="w-full mt-4"
        >
          {loading ? (
            <Loader2 className="animate-spin" />
          ) : (
            "Save Changes"
          )}
        </Button>

      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;