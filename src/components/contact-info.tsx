import { fetchSheetData, type ClubInfoData } from "@/data";
import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";

const linkClass =
  "dark:text-gray-400 text-gray-500 hover:text-[#D73F09] hover:dark:text-[#D73F09] hover:underline";

export function ContactInfo() {
  const [clubInfo, setClubInfo] = useState<ClubInfoData>({});

  useEffect(() => {
    let active = true;
    fetchSheetData().then((data) => {
      if (active && data) {
        setClubInfo(data.clubInfo);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          {clubInfo.email && (
            <>
              <h4 className="font-semibold my-2">Email:</h4>
              <a
                href={clubInfo.email.link || `mailto:${clubInfo.email.display}`}
                className={linkClass}
              >
                {clubInfo.email.display}
              </a>
            </>
          )}

          {clubInfo.discord && (
            <>
              <h4 className="font-semibold my-2">Discord:</h4>
              <a
                href={clubInfo.discord.link || "#"}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {clubInfo.discord.display}
              </a>
            </>
          )}

          {(clubInfo.meetingTime || clubInfo.meetingLocation) && (
            <>
              <h4 className="font-semibold my-2">Meeting Information:</h4>
              <p className="dark:text-gray-400 text-gray-500">
                {clubInfo.meetingTime?.display}
                {clubInfo.meetingTime?.display &&
                  clubInfo.meetingLocation?.display && <br />}
                {clubInfo.meetingLocation?.display}
              </p>
            </>
          )}

          {clubInfo.instagram && (
            <>
              <h4 className="font-semibold my-2">Instagram:</h4>
              <div className="flex items-center space-x-2">
                <Instagram className="w-6 h-6" />
                <a
                  href={clubInfo.instagram.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  {clubInfo.instagram.display}
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
