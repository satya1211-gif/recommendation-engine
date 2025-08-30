import React from 'react';
import { ShoppingBag, Package } from 'lucide-react';
import type { Persona } from '../types';

interface ProductSuggestionsProps {
  persona: Persona | null;
  suggestions: string[];
}

const ProductSuggestions: React.FC<ProductSuggestionsProps> = ({
  persona,
  suggestions,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-100 rounded-lg">
          <Package className="w-6 h-6 text-emerald-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">Product Suggestions</h3>
      </div>
      
      <p className="text-gray-600 mb-6">
        Personalized product recommendations based on customer traits and preferences.
      </p>
      
      {!persona ? (
        <div className="text-center py-8">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Generate a persona first to see recommendations</p>
        </div>
      ) : suggestions.length === 0 ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-medium text-gray-700">Recommendations for:</span>
            <span className="text-emerald-600 font-semibold">{persona.name}</span>
          </div>
          <div className="grid gap-3 max-h-64 overflow-y-auto custom-scrollbar">
            {suggestions.slice(0, 12).map((product, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-emerald-50 rounded-lg transition-all duration-200 border border-transparent hover:border-emerald-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">{product}</span>
              </div>
            ))}
          </div>
          {suggestions.length > 12 && (
            <p className="text-sm text-gray-500 text-center mt-4">
              Showing top 12 of {suggestions.length} recommendations
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductSuggestions;