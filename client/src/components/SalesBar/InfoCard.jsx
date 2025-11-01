const InfoCard = ({ title, value, color = 'indigo' }) => {
  const bgColor = {
    indigo: 'bg-indigo-50 text-indigo-600',
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    red: 'bg-red-50 text-red-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    white: 'bg-white text-black',
  };

  return (
    <div className={`rounded-lg p-4 flex-1 ${bgColor[color].split(' ')[0]}`}>
      <p className="text-gray-500 text-sm mb-1 font-bold">{title}</p>
      <p className={`text-2xl font-bold ${bgColor[color].split(' ')[1]}`}>
        {value}
      </p>
    </div>
  );
};

export default InfoCard;