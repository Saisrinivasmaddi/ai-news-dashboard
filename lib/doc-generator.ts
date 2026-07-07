import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';
import { GeneratedScript } from './types';

export async function generateScriptDocument(script: GeneratedScript, newsCompany: string): Promise<Buffer> {
  const doc = new Document({
    sections: [
      {
        children: [
          // Title
          new Paragraph({
            text: script.title,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            thematicBreak: false,
            run: new TextRun({
              bold: true,
              size: 32,
              color: '000000',
            }),
          }),

          // Subtitle with company
          new Paragraph({
            text: `By ${newsCompany}`,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            run: new TextRun({
              italic: true,
              size: 20,
              color: '666666',
            }),
          }),

          // Hook Section
          new Paragraph({
            text: 'HOOK (0–3 seconds)',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
            run: new TextRun({
              bold: true,
              size: 22,
              color: '1a1a1a',
            }),
          }),

          new Paragraph({
            text: script.hook,
            spacing: { after: 300 },
            alignment: AlignmentType.LEFT,
            run: new TextRun({
              size: 22,
              italics: true,
              color: '333333',
            }),
          }),

          // Script Section
          new Paragraph({
            text: 'SCRIPT (30 seconds)',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
            run: new TextRun({
              bold: true,
              size: 22,
              color: '1a1a1a',
            }),
          }),

          new Paragraph({
            text: script.script,
            spacing: { after: 300 },
            alignment: AlignmentType.LEFT,
            run: new TextRun({
              size: 22,
              color: '333333',
            }),
          }),

          // Description Section
          new Paragraph({
            text: 'DESCRIPTION',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
            run: new TextRun({
              bold: true,
              size: 22,
              color: '1a1a1a',
            }),
          }),

          new Paragraph({
            text: script.description,
            spacing: { after: 300 },
            alignment: AlignmentType.LEFT,
            run: new TextRun({
              size: 22,
              color: '333333',
            }),
          }),

          // Editor Notes Section
          new Paragraph({
            text: 'EDITOR NOTES',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
            run: new TextRun({
              bold: true,
              size: 22,
              color: '1a1a1a',
            }),
          }),

          ...script.editorNotes.map(
            note =>
              new Paragraph({
                text: note,
                spacing: { after: 80 },
                alignment: AlignmentType.LEFT,
                bullet: {
                  level: 0,
                },
                run: new TextRun({
                  size: 22,
                  color: '333333',
                }),
              })
          ),

          new Paragraph({
            text: '',
            spacing: { after: 300 },
          }),

          // Sources Section
          new Paragraph({
            text: 'SOURCES',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 },
            run: new TextRun({
              bold: true,
              size: 22,
              color: '1a1a1a',
            }),
          }),

          ...script.sources.map(
            source =>
              new Paragraph({
                text: source,
                spacing: { after: 100 },
                alignment: AlignmentType.LEFT,
                run: new TextRun({
                  size: 20,
                  color: '0563C1',
                  underline: {},
                }),
              })
          ),

          // Footer
          new Paragraph({
            text: '',
            spacing: { after: 400 },
          }),

          new Paragraph({
            text: 'Generated with AI News Dashboard • Ready for short-form video production',
            alignment: AlignmentType.CENTER,
            spacing: { before: 400 },
            border: {
              top: {
                color: 'CCCCCC',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
            run: new TextRun({
              size: 18,
              color: '999999',
              italics: true,
            }),
          }),
        ],
      },
    ],
  });

  return await Packer.toBuffer(doc);
}
