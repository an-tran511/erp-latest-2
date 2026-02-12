import { Heading, Text, Button } from "@/components/core";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { createFileRoute } from "@tanstack/solid-router";
import { AiOutlinePlus } from "solid-icons/ai";
import styles from "./index.module.css";

export const Route = createFileRoute("/directory/_header/companies/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div class={styles.page}>
      <SectionHeader
        leftSection={
          <Heading size="4" as="h1">
            Công ty
          </Heading>
        }
        rightSection={<Button leftSection={<AiOutlinePlus />}>Mới</Button>}
      />

      <div class={styles.subpage}>
        <div class={styles.tableCard}>
          <table class={styles.table}>
            <thead class={styles.thead}>
              <tr>
                <th class={styles.th}>Order ID</th>
                <th class={styles.th}>Customer</th>
                <th class={styles.th}>Date</th>
                <th class={styles.th}>Salesperson</th>
                <th class={`${styles.th} ${styles.thNumeric}`}>Amount</th>
                <th class={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr class={styles.row}>
                <td class={styles.cell}>
                  <a href="#" class={styles.orderId}>
                    SO-2024-0012
                  </a>
                </td>
                <td class={styles.cell}>Precision Moulding Solutions Inc.</td>
                <td class={styles.cell}>May 24, 2024</td>
                <td class={styles.cell}>S. Jenkins</td>
                <td class={`${styles.cell} ${styles.cellNumeric}`}>$10,592.10</td>
                <td class={styles.cell}>
                  <span class={`${styles.statusPill} ${styles.statusDraft}`}>DRAFT</span>
                </td>
              </tr>
              <tr class={styles.row}>
                <td class={styles.cell}>
                  <a href="#" class={styles.orderId}>
                    SO-2024-0011
                  </a>
                </td>
                <td class={styles.cell}>Advanced Automotive Ltd</td>
                <td class={styles.cell}>May 23, 2024</td>
                <td class={styles.cell}>A. Miller</td>
                <td class={`${styles.cell} ${styles.cellNumeric}`}>$45,200.00</td>
                <td class={styles.cell}>
                  <span class={`${styles.statusPill} ${styles.statusSent}`}>SENT</span>
                </td>
              </tr>
              <tr class={styles.row}>
                <td class={styles.cell}>
                  <a href="#" class={styles.orderId}>
                    SO-2024-0020
                  </a>
                </td>
                <td class={styles.cell}>MedTech Systems</td>
                <td class={styles.cell}>May 22, 2024</td>
                <td class={styles.cell}>E. Parker</td>
                <td class={`${styles.cell} ${styles.cellNumeric}`}>$9,470.67</td>
                <td class={styles.cell}>
                  <span class={`${styles.statusPill} ${styles.statusDraft}`}>DRAFT</span>
                </td>
              </tr>
              <tr class={styles.row}>
                <td class={styles.cell}>
                  <a href="#" class={styles.orderId}>
                    SO-2024-0021
                  </a>
                </td>
                <td class={styles.cell}>Apex Engineering</td>
                <td class={styles.cell}>May 20, 2024</td>
                <td class={styles.cell}>L. Chen</td>
                <td class={`${styles.cell} ${styles.cellNumeric}`}>$9,400.19</td>
                <td class={styles.cell}>
                  <span class={`${styles.statusPill} ${styles.statusInvoiced}`}>INVOICED</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
