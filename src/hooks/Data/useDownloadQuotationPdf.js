import { useMutation } from "@tanstack/react-query";
import { downloadFile } from "../../services/general";

export function useDownloadQuotationPdf() {
  return useMutation({
    mutationFn: async (quotationId) => {
      const blob = await downloadFile(`/quotation/${quotationId}/pdf`);

      return {
        blob,
        quotationId,
      };
    },

    onSuccess: ({ blob, quotationId }) => {
      try {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `quotation-${quotationId}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error saving PDF:", error);
      }
    },

    onError: (error) => {
      console.error("Failed to download quotation:", error.response);
    },
  });
}