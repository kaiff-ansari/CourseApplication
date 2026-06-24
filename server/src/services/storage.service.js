import ImageKit from "imagekit";

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL
});

export async function uploadVideo(buffer, filename) {
    const result = await imagekit.upload({
        file: buffer,
        filename:filename,
        folder: "/course-videos"
    });

    return result;
}

export async function uploadImage(buffer, filename) {
    const result = await imagekit.upload({
        file: buffer,
        fileName: filename,
        folder: "/course-images"
    });

    return result;
}

