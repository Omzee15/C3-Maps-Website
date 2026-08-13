import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/sections/Footer";

const CONTACT_EMAIL = "YOUR CONTACT EMAIL HERE";

export const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 px-6 py-16">
        <div className="container max-w-3xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to C3 Maps
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-12">Last updated: August 13, 2026</p>

          <div className="prose prose-neutral max-w-none space-y-10 text-foreground">
            <p className="text-lg leading-relaxed text-muted-foreground">
              C3 Maps ("we", "our", "the app") is a travel companion app that helps
              you know when to get off the bus or train, and lets you share your
              live location with a small group of friends during a trip.
            </p>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>

              <h3 className="text-lg font-semibold mb-2">Location data</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                C3 Maps uses your device's precise (GPS) and approximate location to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground mb-4">
                <li>Show your position on the map</li>
                <li>Calculate routes and estimated time of arrival</li>
                <li>Alert you before you reach your destination (Travel Mode)</li>
                <li>
                  Share your live location with members of a travel group you
                  create or join (Group Travel)
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Location is only collected while the app is in use and an active
                trip or group session is running. We do not collect location in
                the background when the app is closed.
              </p>

              <h3 className="text-lg font-semibold mb-2">Profile information</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Your display name and, optionally, an email address, are stored
                locally on your device to identify you within a group. This
                information is not sold or shared with third parties, and is only
                transmitted to our group server to identify you to other members
                of a group you explicitly join.
              </p>

              <h3 className="text-lg font-semibold mb-2">Group Travel data</h3>
              <p className="text-muted-foreground leading-relaxed">
                When you use Group Travel, your live location, name, and the
                group's shared destination are transmitted to our server and to
                other members of the same group in real time, for the purpose of
                showing everyone's position on a shared map. This data is held in
                memory for the duration of the group session and is not
                permanently stored or used for any purpose other than operating
                the live map.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Information We Do Not Collect</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not collect advertising identifiers, and we do not use your
                data for advertising or sell it to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Third-Party Services</h2>
              <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                <li>
                  <span className="font-medium text-foreground">Routing:</span>{" "}
                  Route and ETA calculations are provided by the OSRM routing
                  service. Your route coordinates are sent to this service to
                  calculate directions.
                </li>
                <li>
                  <span className="font-medium text-foreground">Push notifications:</span>{" "}
                  Delivered via Expo's push notification infrastructure to alert
                  you before your stop.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                Group session data (locations, group membership) exists only for
                the duration of an active group and is discarded when the group
                ends. Your locally stored profile (name/email) remains on your
                device until you clear it in the app or uninstall the app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Your Choices</h2>
              <p className="text-muted-foreground leading-relaxed">
                You can deny location permission, though core features (route
                tracking, arrival alerts, live group map) will not function
                without it. You can clear your saved profile at any time from
                within the app.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                Questions about this policy can be sent to:{" "}
                <span className="font-medium text-foreground">{CONTACT_EMAIL}</span>
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy;
