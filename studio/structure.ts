import type {StructureResolver} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {IoDocumentsOutline, IoDocumentOutline, IoSettingsOutline, IoGridOutline} from 'react-icons/io5'

export const singletonTypes = new Set(['siteSettings', 'indexPage', 'aboutPage', 'artistPage', 'pressPage'])

const pages = [
  {id: 'indexPage', title: 'Home', docTitle: 'Home Page'},
  {id: 'aboutPage', title: 'About', docTitle: 'About Page'},
  {id: 'artistPage', title: 'Artist', docTitle: 'Artist Page'},
  {id: 'pressPage', title: 'Press', docTitle: 'Press Page'},
]

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Site Settings')
        .icon(IoSettingsOutline)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      // Drag-and-drop ordering (replaces the v2 order-documents plugin).
      orderableDocumentListDeskItem({type: 'project', title: 'Projects', icon: IoGridOutline, S, context}),
      ...S.documentTypeListItems().filter(
        (listItem) => !singletonTypes.has(listItem.getId() ?? '') && listItem.getId() !== 'project',
      ),
      S.listItem()
        .title('Pages')
        .icon(IoDocumentsOutline)
        .child(
          S.list()
            .title('Page')
            .items(
              pages.map(({id, title, docTitle}) =>
                S.listItem()
                  .title(title)
                  .icon(IoDocumentOutline)
                  .child(S.document().schemaType(id).documentId(id).title(docTitle)),
              ),
            ),
        ),
    ])
