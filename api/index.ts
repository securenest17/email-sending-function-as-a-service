import express, { Request, Response } from "express";
import dotenv from "dotenv";

import { transporter } from "../src/config/mailer";
import { SendEmailBody } from "../src/types/email";
import { success, error } from "../src/utils/response";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  return success(res, null, "Email Service Running");
});

app.post(
  "/send-email",
  async (
    req: Request<{}, {}, SendEmailBody>,
    res: Response
  ) => {
    try {
      const { to, subject, text, html } = req.body;

      if (!to || !subject || (!text && !html)) {
        return error(
          res,
          "to, subject and text/html are required",
          400
        );
      }

      const info = await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to,
        subject,
        text,
        html
      });

      return success(
        res,
        {
          messageId: info.messageId
        },
        "Email sent successfully"
      );
    } catch (err) {
      return error(
        res,
        err instanceof Error
          ? err.message
          : "Unknown error"
      );
    }
  }
);

export default app;