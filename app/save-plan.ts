import { buildPlan, type Plan } from "./plans";

// Generate a phone-friendly keepsake in the browser, without collecting an email address.
export async function savePlan(plan: Plan, firstBooking: boolean) {
  const result = buildPlan(plan);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  canvas.width = 1200;
  canvas.height = 1700;

  function paragraph(text: string, y: number, width = 970) {
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? line + " " + word : word;
      if (ctx!.measureText(next).width > width) {
        ctx!.fillText(line, 100, y);
        line = word;
        y += 47;
      } else line = next;
    }
    ctx!.fillText(line, 100, y);
    return y + 47;
  }

  const label = (text: string, top: number) => {
    ctx.fillStyle = "#845e32";
    ctx.font = "bold 25px Arial";
    ctx.fillText(text.toUpperCase(), 100, top);
    ctx.fillStyle = "#1b1b18";
    ctx.font = "34px Arial";
  };

  ctx.fillStyle = "#f6f1e8";
  ctx.fillRect(0, 0, 1200, 1700);
  ctx.fillStyle = "#151713";
  ctx.fillRect(0, 0, 1200, 360);
  ctx.fillStyle = "#e4c08f";
  ctx.font = "bold 26px Arial";
  ctx.fillText("THE PHOTO COMPANY     /     LAHORE", 100, 89);
  ctx.fillStyle = "#fffaf0";
  ctx.font = "90px Georgia, serif";
  ctx.fillText(result.title + " shoot plan", 96, 212);
  ctx.font = "35px Arial";
  ctx.fillText(result.summary, 100, 292);

  label("01     /     Creative direction", 455);
  let y = paragraph(result.direction, 523) + 48;
  label("02     /     Shot list", y);
  y += 71;
  for (const idea of result.ideas) {
    ctx.strokeStyle = "#98713f";
    ctx.lineWidth = 2;
    ctx.strokeRect(102, y - 25, 25, 25);
    ctx.fillText(idea, 155, y, 945);
    y += 72;
  }
  y += 24;
  label("03     /     Before the shoot", y);
  y = paragraph(result.prep, y + 68);
  if (plan.reference) {
    ctx.font = "italic 32px Georgia, serif";
    ctx.fillText("Reference   /   " + plan.reference.name, 100, y + 30);
  }
  ctx.fillStyle = "#b6a184";
  ctx.fillRect(100, 1495, 1000, 2);
  ctx.fillStyle = "#1b1b18";
  ctx.font = "italic 48px Georgia, serif";
  ctx.fillText("Abdul Muneem", 100, 1580);
  ctx.font = "28px Arial";
  ctx.textAlign = "right";
  ctx.fillText("@thephotocompany.pk", 1100, 1574);
  if (firstBooking) {
    ctx.textAlign = "left";
    ctx.fillStyle = "#845e32";
    ctx.fillText("Ask for 10% off your first booking when you contact the studio.", 100, 1640);
  }
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Unable to save plan");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = result.title.toLowerCase() + "-shoot-plan.png";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
