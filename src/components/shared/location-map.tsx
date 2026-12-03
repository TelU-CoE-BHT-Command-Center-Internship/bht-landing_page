"use client";

import "maplibre-gl/dist/maplibre-gl.css";

import { useEffect, useRef, useState } from "react";

type MapStatus = "error" | "idle" | "loading" | "ready";

type LocationMapClientProps = {
  errorLabel: string;
  latitude: number;
  loadingLabel: string;
  longitude: number;
  mapLabel: string;
  markerLabel: string;
  styleUrl: string;
};

// MapLibre map with OpenFreeMap tiles. It loads only when it scrolls near the screen.
export function LocationMapClient({
  errorLabel,
  latitude,
  loadingLabel,
  longitude,
  mapLabel,
  markerLabel,
  styleUrl,
}: LocationMapClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<MapStatus>("idle");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let loaded = false;
    let loadingTimeout: ReturnType<typeof setTimeout> | undefined;
    let map: import("maplibre-gl").Map | undefined;
    let marker: import("maplibre-gl").Marker | undefined;

    const initializeMap = async () => {
      setStatus("loading");
      loadingTimeout = setTimeout(() => {
        if (!(disposed || loaded)) setStatus("error");
      }, 30_000);

      try {
        const maplibre = await import("maplibre-gl");
        if (disposed) return;

        maplibre.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
        map = new maplibre.Map({
          center: [longitude, latitude],
          container,
          cooperativeGestures: true,
          dragRotate: false,
          maxZoom: 18,
          minZoom: 11,
          pitchWithRotate: false,
          style: styleUrl,
          zoom: 16,
        });

        const handleReady = () => {
          if (disposed || loaded) return;
          loaded = true;
          clearTimeout(loadingTimeout);
          setStatus("ready");
        };

        map.once("load", handleReady);
        map.once("error", () => {
          if (!(disposed || loaded)) {
            clearTimeout(loadingTimeout);
            setStatus("error");
          }
        });

        map.getCanvas().setAttribute("aria-label", mapLabel);
        map.addControl(
          new maplibre.NavigationControl({
            showCompass: false,
            showZoom: true,
          }),
          "top-left",
        );

        marker = new maplibre.Marker({ color: "#ec3237", scale: 1.05 })
          .setLngLat([longitude, latitude])
          .addTo(map);
        const markerElement = marker.getElement();
        markerElement.setAttribute("aria-label", markerLabel);
        markerElement.setAttribute("role", "img");
        markerElement.setAttribute("title", markerLabel);

        if (map.loaded()) handleReady();
      } catch {
        clearTimeout(loadingTimeout);
        if (!disposed) setStatus("error");
      }
    };

    const cleanup = () => {
      disposed = true;
      clearTimeout(loadingTimeout);
      marker?.remove();
      map?.remove();
    };

    if (!("IntersectionObserver" in window)) {
      void initializeMap();
      return cleanup;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void initializeMap();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      cleanup();
    };
  }, [latitude, longitude, mapLabel, markerLabel, styleUrl]);

  return (
    <div
      className="relative h-80 w-full overflow-hidden rounded-xl border bg-muted"
      data-map-status={status}
    >
      <div className="absolute inset-0" ref={containerRef} />
      {status !== "ready" ? (
        <output className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          {status === "error" ? errorLabel : loadingLabel}
        </output>
      ) : null}
    </div>
  );
}
