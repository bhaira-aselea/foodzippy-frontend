interface Section7Data {
  remarks: string;
}

interface Section7Props {
  data: Section7Data;
  onUpdate: (data: Section7Data) => void;
  errors?: { [key: string]: string };
}

function Section7({ data, onUpdate, errors = {} }: Section7Props) {
  const handleChange = (value: string) => {
    onUpdate({ remarks: value });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Remarks</h2>
        <p className="text-slate-600">Any additional information you'd like to share</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-lg font-semibold text-slate-900 mb-3">
            Additional Remarks or Notes
          </label>
          <textarea
            value={data.remarks}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Share any additional remarks, special requests, or notes about your restaurant..."
            rows={8}
            className={`w-full px-4 py-3 text-lg border-2 rounded-lg focus:outline-none transition-colors resize-none ${
              errors.remarks ? 'border-red-500 focus:border-red-600' : 'border-slate-300 focus:border-red-500'
            }`}
          />
          {errors.remarks && (
            <p className="text-red-500 text-sm mt-2">{errors.remarks}</p>
          )}
          <p className="text-sm text-slate-500 mt-2">
            {data.remarks.length} characters
          </p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Almost Done!</h3>
          <p className="text-blue-800">
            You're on the final step. Review your information and click "Submit Registration" to complete the process.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Section7;
