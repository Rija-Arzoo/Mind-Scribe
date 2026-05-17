import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema(
  {
    feature: {
      type: String,
      enum: ['sentiment', 'summarize', 'toxicity'],
      required: true,
    },
    inputPreview: { type: String, maxlength: 120 },
    result: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Analysis || mongoose.model('Analysis', analysisSchema);
