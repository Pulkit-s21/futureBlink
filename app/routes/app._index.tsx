import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { authenticate } from "../shopify.server";
import { boundary } from "@shopify/shopify-app-react-router/server";
import AnnouncementForm from "../components/AnnouncementForm";
import { connectDB } from "../lib/mongodb.server";
import Announcement from "../models/Announcement";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);

  return null;
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  await connectDB();

  const formData = await request.formData();

  const announcement = formData.get("announcement")?.toString();

  if (!announcement) {
    return {
      success: false,
      message: "Announcement is required",
    };
  }

  const savedAnnouncement = await Announcement.create({
    text: announcement,
  });

  await admin.graphql(
    `#graphql
      mutation SetAnnouncement($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
            key
            namespace
            value
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      variables: {
        metafields: [
          {
            ownerId: "gid://shopify/Shop/81648910560",
            namespace: "my_app",
            key: "announcement",
            type: "single_line_text_field",
            value: announcement,
          },
        ],
      },
    },
  );

  return {
    success: true,
    announcement: savedAnnouncement,
  };
};

export default function Index() {
  return (
    <s-page heading="FutureBlink Announcement">
      <AnnouncementForm />
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
