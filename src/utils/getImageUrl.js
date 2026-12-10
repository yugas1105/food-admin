const getImageUrl = (image) => {
    if (!image) return "";

    // New Cloudinary images
    if (image.startsWith("http")) {
        return image;
    }

    // Existing local images
    const cleanPath = image
        .replace(/\\/g, "/")
        .replace(/^\/+/, "");

    return `${import.meta.env.VITE_API_URL}/${cleanPath}`;
};

export default getImageUrl;
