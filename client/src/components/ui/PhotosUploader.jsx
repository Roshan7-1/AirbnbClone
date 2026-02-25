import React, { useState } from "react";
import axios from "axios";

const PhotosUploader = ({ addedPhotos, setAddedPhotos }) => {
  const [photoLink, setPhotoLink] = useState("");

  async function addPhotoByLink(e) {
    e.preventDefault();
    const { data } = await axios.post("/upload-by-link", { link: photoLink });
    setAddedPhotos([...addedPhotos, data]);
    setPhotoLink("");
  }

  function uploadPhoto(e) {
    const files = e.target.files;
    const data = new FormData();

    for (let file of files) {
      data.append("photos", file);
    }

    axios.post("/upload", data).then((res) => {
      setAddedPhotos((prev) => [...prev, ...res.data]);
    });
  }

  return (
    <>
      <div className="flex gap-2">
        <input
          type="text"
          value={photoLink}
          onChange={(e) => setPhotoLink(e.target.value)}
          placeholder="Add using link..."
        />
        <button onClick={addPhotoByLink}>Add</button>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-2">
        {addedPhotos.map((link) => (
          <img
            key={link}
            src={`http://localhost:4000/uploads/${link}`}
            className="rounded-xl"
          />
        ))}

        <label className="border rounded-xl p-8 text-center cursor-pointer">
          Upload
          <input type="file" multiple className="hidden" onChange={uploadPhoto} />
        </label>
      </div>
    </>
  );
};

export default PhotosUploader;