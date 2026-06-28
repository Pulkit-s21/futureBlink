import { useFetcher } from "react-router";
import { useEffect, useState } from "react";

export default function AnnouncementForm() {
  const fetcher = useFetcher();

  const [announcement, setAnnouncement] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // to reset the saved message after 2 sec
  useEffect(() => {
    if (fetcher.data?.success) {
      setShowSuccess(true);

      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [fetcher.data]);

  return (
    <fetcher.Form method="post">
      <s-section heading="Announcement Dashboard">
        <input type="hidden" name="announcement" value={announcement} />

        <s-text-field
          label="Announcement Text"
          value={announcement}
          onInput={(e: any) => setAnnouncement(e.target.value)}
        />

        <div style={{ marginTop: "16px" }}>
          <s-button type="submit">Save</s-button>
        </div>

        {showSuccess && <s-text>Saved successfully</s-text>}
      </s-section>
    </fetcher.Form>
  );
}
