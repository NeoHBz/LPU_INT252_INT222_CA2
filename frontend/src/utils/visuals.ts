export const activityTypeColors: Record<string, string> = {
    // Soft/Pastel backgrounds for slots
    "Classes": "bg-blue-100 border-blue-200 text-blue-800 hover:bg-blue-200",
    "Work": "bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200",
    "Exercise": "bg-green-100 border-green-200 text-green-800 hover:bg-green-200",
    "Coding": "bg-purple-100 border-purple-200 text-purple-800 hover:bg-purple-200",
    "Social": "bg-pink-100 border-pink-200 text-pink-800 hover:bg-pink-200",
    "Leisure": "bg-yellow-100 border-yellow-200 text-yellow-800 hover:bg-yellow-200",
    "Break": "bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100",
    "Other": "bg-gray-100 border-gray-200 text-gray-800 hover:bg-gray-200",
};

export const getActivityColor = (type?: string, isLocked?: boolean) => {
    if (isLocked) {
        return "bg-slate-100 border-slate-300 text-slate-700 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,.02)_25%,rgba(0,0,0,.02)_50%,transparent_50%,transparent_75%,rgba(0,0,0,.02)_75%,rgba(0,0,0,.02))] bg-[length:10px_10px]";
    }
    
    return activityTypeColors[type || "Other"] || activityTypeColors["Other"];
};
