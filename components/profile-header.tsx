import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Camera, Edit } from "lucide-react";

export function ProfileHeader() {
  return (
    <div className="bg-white">
      {/* Cover Photo */}
      <div className="relative h-[400px] bg-gray-200">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1715583622581-3245cefe117d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmx1ZXxlbnwxfHx8fDE3NjM5NzQyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-md">
          <Camera className="w-4 h-4" />
          <span>Upravit úvodní fotku</span>
        </button>
      </div>

      {/* Profile Info Section */}
      <div className="max-w-[1440px] mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between pb-4 border-b">
          {/* Profile Picture and Name */}
          <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-8 md:-mt-16">
            <div className="relative">
              <div className="w-32 h-32 md:w-[168px] md:h-[168px] rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQwMzc5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-2 right-2 w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <h1 className="text-3xl mb-1">Jan Novák</h1>
              <p className="text-gray-600">1,2 tis. přátel</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mb-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              + Přidat příběh
            </button>
            <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2">
              <Edit className="w-4 h-4" />
              <span>Upravit profil</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
