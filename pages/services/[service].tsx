import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { serviceData, ServiceData } from "../../data/services";
import {
  HiCheck,
  HiDocumentText,
  HiClock,
  HiCurrencyRupee,
} from "react-icons/hi";

export default function ServicePage() {
  const router = useRouter();
  const { service } = router.query;

  // Default data if service not found
  const defaultData: ServiceData = {
    title: "Service Details",
    description:
      "Professional service with expert assistance and complete compliance support.",
    features: [
      "Expert consultation",
      "Document preparation",
      "Government filing",
      "Follow-up support",
      "Compliance assistance",
    ],
    process: [
      "Initial consultation",
      "Document collection",
      "Application preparation",
      "Government submission",
      "Certificate issuance",
    ],
    documents: [
      "Identity proof",
      "Address proof",
      "Business documents",
      "Financial statements",
      "Other relevant documents",
    ],
    pricing: "₹1,999",
    duration: "5-7 working days",
  };

  const data =
    service && typeof service === "string"
      ? serviceData[service] || defaultData
      : defaultData;

  if (router.isFallback) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              {data.title}
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {data.description}
            </p>
          </div>

          {/* Service Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Features */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Key Features
              </h2>
              <ul className="space-y-3">
                {data.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <HiCheck className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Process
              </h2>
              <ol className="space-y-3">
                {data.process.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Documents and Pricing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Required Documents */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Required Documents
              </h2>
              <ul className="space-y-2">
                {data.documents.map((document, index) => (
                  <li key={index} className="flex items-center">
                    <HiDocumentText className="w-4 h-4 text-gray-400 mr-3" />
                    <span className="text-gray-700">{document}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing and Duration */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Pricing & Timeline
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Service Fee:</span>
                  <span className="text-2xl font-bold text-orange-500 flex items-center">
                    <HiCurrencyRupee className="w-6 h-6 mr-1" />
                    {data.pricing}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Processing Time:</span>
                  <span className="text-lg font-semibold text-gray-800 flex items-center">
                    <HiClock className="w-5 h-5 mr-2" />
                    {data.duration}
                  </span>
                </div>
                <button className="w-full bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-200 font-semibold">
                  Get Started Now
                </button>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-6 opacity-90">
              Contact our experts today and get professional assistance for your
              business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                Call Now: +91 98765 43210
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors duration-200">
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
