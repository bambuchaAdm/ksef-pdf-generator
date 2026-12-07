import { Content, DynamicContent } from 'pdfmake/interfaces';
import i18n from 'i18next';
import { Position } from '@shared/enums/common.enum';
import { createVersionLabel } from '@shared/generators/common/functions';
import { formatText } from '../../../shared/PDF-functions';
import FormatTyp from '../../../shared/enums/common.enum';

/**
 * The footer of every page: where the PDF was generated on the left, the page number on the right.
 * "Generated in" used to end the content, and on a full last page it moved alone to a new, blank page.
 */
export function generatePageFooter(application?: string): DynamicContent {
  return (currentPage: number, pageCount: number): Content => ({
    columns: [
      {
        text: [
          formatText(i18n.t('invoice.footer.generatedIn'), FormatTyp.Label),
          formatText(createVersionLabel(application), FormatTyp.Value),
        ],
        fontSize: 7,
        alignment: Position.LEFT,
      },
      {
        text: `${currentPage.toString()} ${i18n.t('invoice.footer.pagesTotal')} ${pageCount}`,
        alignment: Position.RIGHT,
        width: 'auto',
      },
    ],
    columnGap: 12,
    margin: [40, 0, 40, 0],
  });
}
