import IotThumbnail from "./thumbnails/IotThumbnail";
import DroneThumbnail from "./thumbnails/DroneThumbnail";
import EmailThumbnail from "./thumbnails/EmailThumbnail";
import FederatedThumbnail from "./thumbnails/FederatedThumbnail";
import FairShareThumbnail from "./thumbnails/FairShareThumbnail";
import ResumeIQThumbnail from "./thumbnails/ResumeIQThumbnail";
import ConnectiveThumbnail from "./thumbnails/ConnectiveThumbnail";
import TechTitansThumbnail from "./thumbnails/TechTitansThumbnail";
import StudStudyThumbnail from "./thumbnails/StudStudyThumbnail";

const THUMBNAIL_MAP: Record<string, React.ComponentType> = {
  iot: IotThumbnail,
  drone: DroneThumbnail,
  email: EmailThumbnail,
  federated: FederatedThumbnail,
  fairshare: FairShareThumbnail,
  resumeiq: ResumeIQThumbnail,
  connective: ConnectiveThumbnail,
  techtitans: TechTitansThumbnail,
  studstudy: StudStudyThumbnail,
};

export default function Thumbnail({ name }: { name: string }) {
  const Graphic = THUMBNAIL_MAP[name];
  return Graphic ? <Graphic /> : null;
}
