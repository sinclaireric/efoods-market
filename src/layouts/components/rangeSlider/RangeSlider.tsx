"use client";

import config from "@/config/config.json";
import { createUrl } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./rangeSlider.css";

const RangeSlider = ({
  maxPriceData,
}: {
  maxPriceData: { amount: string; currencyCode: string };
}) => {
  const { currencyCode, currencySymbol } = config.shopify;
  const maxAmount = parseInt(maxPriceData?.amount) || 100000;

  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(maxAmount);
  const [isDragging, setIsDragging] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const getMinPrice = searchParams.get("minPrice");
  const getMaxPrice = searchParams.get("maxPrice");

  const rangeRef = useRef<HTMLDivElement>(null);
  const minThumbRef = useRef<HTMLDivElement>(null);
  const maxThumbRef = useRef<HTMLDivElement>(null);
  const rangeLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize with URL params if available
    if (getMinPrice) {
      setMinValue(parseInt(getMinPrice));
    }
    if (getMaxPrice) {
      setMaxValue(parseInt(getMaxPrice));
    } else {
      setMaxValue(maxAmount);
    }
  }, [getMinPrice, getMaxPrice, maxAmount]);

  useEffect(() => {
    updateRangeBar();
  }, [minValue, maxValue]);

  const updateRangeBar = () => {
    if (
      !rangeLineRef.current ||
      !minThumbRef.current ||
      !maxThumbRef.current ||
      !rangeRef.current
    )
      return;

    const rangeWidth = rangeRef.current.getBoundingClientRect().width;
    const minPercent = (minValue / maxAmount) * 100;
    const maxPercent = (maxValue / maxAmount) * 100;

    // Update the range line position
    rangeLineRef.current.style.left = `${minPercent}%`;
    rangeLineRef.current.style.width = `${maxPercent - minPercent}%`;

    // Update thumbs position
    minThumbRef.current.style.left = `${minPercent}%`;
    maxThumbRef.current.style.left = `${maxPercent}%`;
  };

  const handleStart = (thumb: "min" | "max") => (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDragging(true);

    const rangeRect = rangeRef.current?.getBoundingClientRect();
    if (!rangeRect) return;

    const rangeWidth = rangeRect.width;
    const rangeLeft = rangeRect.left;

    const getClientX = (event: MouseEvent | TouchEvent) => {
      if ('touches' in event) {
        return event.touches[0].clientX;
      }
      return event.clientX;
    };

    const handleMove = (event: MouseEvent | TouchEvent) => {
      const clientX = getClientX(event);
      const offsetX = clientX - rangeLeft;
      const percent = Math.max(0, Math.min(100, (offsetX / rangeWidth) * 100));
      const newValue = Math.round((percent / 100) * maxAmount);

      if (thumb === "min") {
        const cappedValue = Math.max(0, Math.min(maxValue - 100, newValue));
        setMinValue(cappedValue);
      } else {
        const cappedValue = Math.max(minValue + 100, Math.min(maxAmount, newValue));
        setMaxValue(cappedValue);
      }
    };

    const handleEnd = () => {
      setIsDragging(false);
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleEnd);
      document.removeEventListener("touchmove", handleMove);
      document.removeEventListener("touchend", handleEnd);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleEnd);
    document.addEventListener("touchmove", handleMove);
    document.addEventListener("touchend", handleEnd);
  };

  function priceChange(minValue: number, maxValue: number) {
    const newParams = new URLSearchParams(searchParams.toString());

    // Update or add "minPrice" and "maxPrice" parameters
    if (minValue > 0) {
      newParams.set("minPrice", minValue.toString());
    } else {
      newParams.delete("minPrice");
    }
    
    if (maxValue < maxAmount) {
      newParams.set("maxPrice", maxValue.toString());
    } else {
      newParams.delete("maxPrice");
    }

    router.push(createUrl("/deals", newParams), { scroll: false });
  }

  const showSubmitButton =
    (minValue !== (getMinPrice ? parseInt(getMinPrice) : 0) ||
      maxValue !== (getMaxPrice ? parseInt(getMaxPrice) : maxAmount)) &&
    (minValue !== 0 || maxValue !== maxAmount);

  return (
    <div className="range-slider-container">
      <div className="flex justify-between text-sm font-semibold mb-2">
        <p className="text-gray-700 dark:text-gray-300">
          {minValue.toLocaleString()} {currencySymbol}
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          {maxValue.toLocaleString()} {currencySymbol}
        </p>
      </div>

      <div className="range-slider" ref={rangeRef}>
        <div className="slider-track"></div>
        <div className="slider-range" ref={rangeLineRef}></div>
        <div
          className="slider-thumb thumb-min"
          ref={minThumbRef}
          onMouseDown={handleStart("min")}
          onTouchStart={handleStart("min")}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={maxAmount}
          aria-valuenow={minValue}
          tabIndex={0}
        ></div>
        <div
          className="slider-thumb thumb-max"
          ref={maxThumbRef}
          onMouseDown={handleStart("max")}
          onTouchStart={handleStart("max")}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={maxAmount}
          aria-valuenow={maxValue}
          tabIndex={0}
        ></div>
      </div>

      <div className="flex gap-2 mt-4">
        {showSubmitButton && (
          <>
            <button
              className="btn btn-sm btn-primary flex-1"
              onClick={() => {
                priceChange(minValue, maxValue);
              }}
            >
              Filtrer
            </button>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => {
                setMinValue(0);
                setMaxValue(maxAmount);
                const newParams = new URLSearchParams(searchParams.toString());
                newParams.delete("minPrice");
                newParams.delete("maxPrice");
                router.push(createUrl("/deals", newParams), { scroll: false });
              }}
              title="Réinitialiser les filtres de prix"
            >
              ✕
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default RangeSlider;
