import { Content, ContextPageSize, DynamicContent, Node } from 'pdfmake/interfaces';
import i18n from 'i18next';
import { Position } from '@shared/enums/common.enum';
import { createVersionLabel } from '@shared/generators/common/functions';
import { formatText } from '../../../shared/PDF-functions';
import FormatTyp from '../../../shared/enums/common.enum';

const PAGE_MARGIN = 40;

/**
 * The footer of every page, under a thin line: where the PDF was generated on the left, the page number
 * on the right. "Generated in" used to end the content, and on a full last page it moved alone to a new,
 * blank page.
 */
export function generatePageFooter(application?: string): DynamicContent {
  return (currentPage: number, pageCount: number, pageSize: ContextPageSize): Content => ({
    stack: [
      {
        canvas: [
          {
            type: 'line',
            x1: 0,
            y1: 0,
            x2: pageSize.width - 2 * PAGE_MARGIN,
            y2: 0,
            lineWidth: 0.5,
            lineColor: '#c0bfc1',
          },
        ],
        margin: [0, 0, 0, 4],
      },
      {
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
      },
    ],
    margin: [PAGE_MARGIN, 8, PAGE_MARGIN, 0],
  });
}

/** Room a section heading needs below it: itself, a table header and a row or two. */
const HEADING_KEEP = 90;

/**
 * A section heading (createHeader, createSubHeader) too close to the bottom of a page starts the next one,
 * so it is never left alone above content on the following page.
 */
export function keepHeadingsWithContent(currentNode: Node): boolean {
  if (!currentNode.headlineLevel) return false;
  const { top, pageInnerHeight } = currentNode.startPosition;
  return pageInnerHeight + PAGE_MARGIN - top < HEADING_KEEP;
}
