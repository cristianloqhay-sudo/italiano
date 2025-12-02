import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { APP_DATA } from '../constants';
import { Facebook, Instagram, Music, BookOpen } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const chartData = Object.keys(APP_DATA).map(key => ({
    name: APP_DATA[key].title.split(' ')[0],
    value: APP_DATA[key].items.length
  }));

  const COLORS = ['#3A5A40', '#588157', '#A3B18A', '#DAD7CD', '#D4A373', '#FAEDCD', '#CCD5AE'];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-[#3A5A40] mb-3">Benvenuto! Bienvenido.</h2>
        <p className="text-gray-600 text-lg">Esta aplicación interactiva está diseñada para ayudarte a dominar el vocabulario italiano esencial. Explora las categorías en el menú para comenzar.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Info Card */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border-t-4 border-[#D4A373]">
          <h3 className="font-bold text-2xl mb-6 text-[#3A5A40]">Cómo usar esta app</h3>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start">
              <span className="mr-3 text-[#D4A373] font-bold text-xl">➤</span>
              <span>Navega por los temas usando el menú lateral.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#D4A373] font-bold text-xl">➤</span>
              <span><strong>Haz clic en las tarjetas</strong> para revelar la frase de ejemplo y contexto.</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-[#D4A373] font-bold text-xl">➤</span>
              <span>Practica en voz alta usando la guía fonética simplificada (ej. <em>[cháo]</em>).</span>
            </li>
            <li className="flex items-start font-bold text-[#3A5A40]">
              <span className="mr-3 text-[#D4A373] font-bold text-xl">➤</span>
              <span>¡Haz el Test de Vocabulario para comprobar tu nivel!</span>
            </li>
          </ul>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center justify-center min-h-[350px]">
          <h3 className="font-bold text-lg mb-4 text-[#3A5A40]">Composición del Vocabulario</h3>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`${value} términos`, 'Cantidad']}
                  contentStyle={{ backgroundColor: '#FDFBF7', borderRadius: '8px', border: '1px solid #DAD7CD' }}
                />
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Social & CTA */}
      <div className="bg-[#DAD7CD] rounded-xl p-8 text-center shadow-inner relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-[#3A5A40] font-bold text-2xl mb-3">¡Únete a la Comunidad!</h3>
          <p className="text-[#344E41] mb-8 max-w-2xl mx-auto">Síguenos en redes para más tips y contenido gratuito, o empieza tu curso digital completo para dominar el italiano.</p>
          
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <a href="https://www.instagram.com/lexigo2.0/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
              <div className="w-14 h-14 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-md transform transition-transform group-hover:scale-110">
                <Instagram size={28} />
              </div>
              <span className="text-xs mt-2 font-bold text-[#344E41]">Instagram</span>
            </a>

            <a href="https://www.facebook.com/profile.php?id=61583705050960" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-md transform transition-transform group-hover:scale-110">
                <Facebook size={28} />
              </div>
              <span className="text-xs mt-2 font-bold text-[#344E41]">Facebook</span>
            </a>

            <a href="https://www.tiktok.com/@lexigo2.0" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center text-white shadow-md transform transition-transform group-hover:scale-110">
                <Music size={28} />
              </div>
              <span className="text-xs mt-2 font-bold text-[#344E41]">TikTok</span>
            </a>
          </div>

          <a href="https://go.hotmart.com/U103170151V" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-[#D4A373] text-white text-lg font-bold py-3 px-8 rounded-lg hover:bg-[#b08d55] transition-colors shadow-lg transform hover:-translate-y-1">
            <BookOpen className="mr-2" />
            Iniciar Curso Digital
          </a>
        </div>
      </div>
    </div>
  );
};