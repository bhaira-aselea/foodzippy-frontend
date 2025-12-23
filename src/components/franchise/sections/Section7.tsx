interface Section7Data {
  agentName: string;
}

interface Section7Props {
  data: Section7Data;
  onUpdate: (data: Section7Data) => void;
  errors?: { [key: string]: string };
}

function Section7({ data, onUpdate, errors = {} }: Section7Props) {
  const handleChange = (value: string) => {
    onUpdate({ agentName: value });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Agent Information</h2>
        <p className="text-slate-600">Please provide the agent name handling this registration</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-lg font-semibold text-slate-900 mb-3">
            Agent Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.agentName}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Enter agent name"
            className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors ${
              errors.agentName ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-red-500'
            }`}
          />
          {errors.agentName && (
            <p className="text-red-500 text-sm mt-2">{errors.agentName}</p>
          )}
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Almost Done!</h3>
          <p className="text-blue-800">
            After entering the agent name, proceed to the final step to complete restaurant admin details.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Section7;
