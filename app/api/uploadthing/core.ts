import { createUploadthing, type FileRouter } from "uploadthing/server";
import { requireAdmin } from "@/lib/admin";

/** Only authenticated admins can upload files. */
const auth = async () => {
  await requireAdmin();
  return {};
};

const f = createUploadthing();

export const ourFileRouter = {
  projectImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
  teamImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
  serviceImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
  aboutImage: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
  pageHeroImage: f({
    image: { maxFileSize: "8MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
  blogCoverImage: f({
    image: { maxFileSize: "8MB", maxFileCount: 1 },
  })
    .middleware(auth)
    .onUploadComplete(({ file }) => ({ url: file.ufsUrl })),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
