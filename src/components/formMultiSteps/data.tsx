import Button from "./user-interface/button";

interface DataProps {
  data: unknown;
  onStart: () => void;
}

interface FormData {
  fullName?: string;
  age?: number;
  softwareDeveloper?: boolean;
  languages?: Array<{
    name: string;
    rating: string;
  }>;
  [key: string]: any;
}

export default function Data({ data, onStart }: DataProps) {
  const formData = data as FormData;

  const formatValue = (value: any): string => {
    if (typeof value === 'boolean') {
      return value ? 'Sí' : 'No';
    }
    if (typeof value === 'string') {
      return value;
    }
    if (typeof value === 'number') {
      return value.toString();
    }
    return String(value);
  };

  const getRatingLabel = (rating: string): string => {
    const ratingMap: { [key: string]: string } = {
      'it-is-okay': 'Aceptable',
      'good': 'Bueno',
      'excellent': 'Excelente',
      'beginner': 'Principiante',
      'intermediate': 'Intermedio',
      'advanced': 'Avanzado'
    };
    return ratingMap[rating] || rating;
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center px-4 py-8 bg-white pt-24">
      <div className="w-full max-w-2xl shrink-0 space-y-8 mt-16">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-gray-900">Resumen de Información</h2>
          <p className="text-gray-600">Datos registrados en el formulario</p>
        </div>

        {/* Data Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-lg overflow-hidden">
          {/* Personal Information Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Información Personal
            </h3>
          </div>
          
          <div className="p-6 space-y-4">
            {formData.fullName && (
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Nombre Completo:</span>
                <span className="text-gray-900 font-semibold">{formData.fullName}</span>
              </div>
            )}
            
            {formData.age && (
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Edad:</span>
                <span className="text-gray-900">{formData.age} años</span>
              </div>
            )}
            
            {formData.softwareDeveloper !== undefined && (
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="font-medium text-gray-700">Desarrollador de Software:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  formData.softwareDeveloper 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {formatValue(formData.softwareDeveloper)}
                </span>
              </div>
            )}
          </div>

          {/* Languages Section */}
          {formData.languages && formData.languages.length > 0 && (
            <>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Lenguajes de Programación
                </h3>
              </div>
              
              <div className="p-6">
                <div className="grid gap-3">
                  {formData.languages.map((language, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-900 capitalize">{language.name}</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {getRatingLabel(language.rating)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Additional Data Section */}
          {Object.keys(formData).some(key => !['fullName', 'age', 'softwareDeveloper', 'languages'].includes(key)) && (
            <>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Información Adicional
                </h3>
              </div>
              
              <div className="p-6 space-y-3">
                {Object.entries(formData)
                  .filter(([key]) => !['fullName', 'age', 'softwareDeveloper', 'languages'].includes(key))
                  .map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-700 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span className="text-gray-900">{formatValue(value)}</span>
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>

        {/* Action Button */}
        <div className="flex justify-center pt-4">
          <Button type="button" onClick={onStart}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Comenzar de Nuevo
          </Button>
        </div>
      </div>
    </div>
  );
}
