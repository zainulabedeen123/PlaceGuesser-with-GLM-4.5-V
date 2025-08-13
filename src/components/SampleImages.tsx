'use client';

interface SampleImagesProps {
  onImageSelect: (url: string) => void;
}

const sampleImages = [
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Gfp-wisconsin-madison-the-nature-boardwalk.jpg/2560px-Gfp-wisconsin-madison-the-nature-boardwalk.jpg",
    title: "Nature Boardwalk"
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_york_times_square-terabass.jpg/1280px-New_york_times_square-terabass.jpg",
    title: "Times Square"
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Vd-Stein.jpg/1280px-Vd-Stein.jpg",
    title: "Mountain Landscape"
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Tour_eiffel_at_sunrise_from_the_trocadero.jpg/1280px-Tour_eiffel_at_sunrise_from_the_trocadero.jpg",
    title: "Eiffel Tower"
  }
];

export default function SampleImages({ onImageSelect }: SampleImagesProps) {
  return (
    <>
      <h3 className="text-lg font-medium text-gray-900 mb-3">
        Try Sample Images
      </h3>
      <p className="text-gray-600 text-sm mb-4">
        Click any image below to analyze it
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {sampleImages.map((image, index) => (
          <div
            key={index}
            className="cursor-pointer group"
            onClick={() => onImageSelect(image.url)}
          >
            <div className="relative overflow-hidden rounded-lg border border-gray-200 group-hover:border-gray-300 transition-colors">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-16 object-cover group-hover:opacity-80 transition-opacity"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1 text-center">
              {image.title}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
