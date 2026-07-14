/**
 * App.jsx
 * --------
 * Top-level component. It:
 *   1. Loads the listing data (from the API, with a static fallback).
 *   2. Renders the listing page and its sections.
 *   3. Owns the state for the two overlays — the Photo Tour and the Lightbox —
 *      and passes down the callbacks that open them.
 *
 * The Lightbox navigates across a single flat list of every tour image, so
 * prev/next moves through all photos regardless of which room they belong to.
 */
import { useEffect, useMemo, useState } from "react";
import { fetchListing } from "./api";
import { useLockBodyScroll } from "./hooks";

import Header from "./components/Header";
import StickyNav from "./components/StickyNav";
import TitleBar from "./components/TitleBar";
import Gallery from "./components/Gallery";
import Overview from "./components/Overview";
import Description from "./components/Description";
import Sleep from "./components/Sleep";
import Amenities from "./components/Amenities";
import Availability from "./components/Availability";
import Reviews from "./components/Reviews";
import LocationSection from "./components/LocationSection";
import Host from "./components/Host";
import ThingsToKnow from "./components/ThingsToKnow";
import NearbyListings from "./components/NearbyListings";
import BookingColumn from "./components/BookingColumn";
import PhotoTour from "./components/PhotoTour";
import Lightbox from "./components/Lightbox";
import Footer from "./components/Footer";

import "./styles/listing-page.css";

export default function App() {
  const [listing, setListing] = useState(null);
  // Selected stay dates, shared by the calendar and the booking card.
  const [dates, setDates] = useState(null);
  const [tourOpen, setTourOpen] = useState(false);
  // lightbox = null when closed, otherwise the index into the flat image list.
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    fetchListing().then((data) => {
      setListing(data);
      setDates({ checkIn: data.booking.checkIn, checkOut: data.booking.checkOut });
    });
  }, []);

  // Flatten every Photo Tour image into one list for lightbox navigation.
  // Each image carries its room category so the lightbox can title it.
  const allImages = useMemo(() => {
    if (!listing) return [];
    return listing.photoTour.flatMap((group) =>
      group.images.map((img) => ({ ...img, category: group.category }))
    );
  }, [listing]);

  useLockBodyScroll(tourOpen || lightboxIndex !== null);

  if (!listing || !dates) return null; // brief blank frame while data loads

  const openTour = () => setTourOpen(true);
  const openLightboxByImage = (image) => {
    const idx = allImages.findIndex((img) => img.src === image.src && img.alt === image.alt);
    setLightboxIndex(idx === -1 ? 0 : idx);
  };

  return (
    <>
      <Header />
      <StickyNav listing={listing} />

      <main className="container listing">
        <TitleBar listing={listing} />
        <Gallery photos={listing.heroPhotos} onOpenTour={openTour} />

        {/* Two-column region: details on the left, booking column on the right */}
        <div className="listing-body">
          <div className="listing-main">
            <Overview listing={listing} />
            <hr className="divider" />
            <Description listing={listing} />
            <hr className="divider" />
            <Sleep sleep={listing.sleep} />
            <hr className="divider" />
            <Amenities
              amenities={listing.amenities}
              total={listing.amenitiesTotal}
              groups={listing.amenityGroups}
            />
            <hr className="divider" />
            <Availability listing={listing} dates={dates} onDatesChange={setDates} />
          </div>

          <BookingColumn listing={listing} dates={dates} />
        </div>
      </main>

      {/* Full-width sections below the two-column region */}
      <hr className="divider container-divider" />
      <Reviews listing={listing} />
      <hr className="divider container-divider" />
      <LocationSection listing={listing} />
      <hr className="divider container-divider" />
      <Host listing={listing} />
      <hr className="divider container-divider" />
      <ThingsToKnow groups={listing.thingsToKnow} />
      <hr className="divider container-divider" />
      <NearbyListings listings={listing.nearbyListings} />
      <Footer />

      {/* Overlays */}
      {tourOpen && (
        <PhotoTour
          listing={listing}
          onClose={() => setTourOpen(false)}
          onOpenImage={openLightboxByImage}
        />
      )}
      {lightboxIndex !== null && (
        <Lightbox
          images={allImages}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
