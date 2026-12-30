import assert from 'node:assert/strict';
import test from 'node:test';
import { PAGE_META } from '../data/content';
import {
  buildCanonicalUrl,
  buildEducationalOrganizationJsonLd,
  buildPageTitle,
} from './seo';

test('buildPageTitle uses required Paket Bisnis format', () => {
  assert.equal(
    buildPageTitle('Beranda'),
    'Beranda | SMA Nusa Cendekia (Contoh Paket Bisnis)',
  );
  assert.equal(
    buildPageTitle('Kontak'),
    'Kontak | SMA Nusa Cendekia (Contoh Paket Bisnis)',
  );
});

test('buildCanonicalUrl normalizes trailing slashes', () => {
  assert.equal(
    buildCanonicalUrl('/', 'https://REPLACE-ME.netlify.app'),
    'https://REPLACE-ME.netlify.app/',
  );
  assert.equal(
    buildCanonicalUrl('/profil', 'https://REPLACE-ME.netlify.app/'),
    'https://REPLACE-ME.netlify.app/profil',
  );
  assert.equal(
    buildCanonicalUrl('kontak/', 'https://example.sch.id'),
    'https://example.sch.id/kontak',
  );
});

test('all page meta descriptions are between 120 and 155 characters with no ranking or accreditation claims', () => {
  const forbidden = /akreditasi|peringkat|terbaik|juara|penghargaan|testimoni/i;
  for (const [key, meta] of Object.entries(PAGE_META)) {
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 155,
      `${key} description length ${meta.description.length} is outside 120-155`,
    );
    assert.equal(
      forbidden.test(meta.description),
      false,
      `${key} description contains forbidden claim`,
    );
  }
});

test('EducationalOrganization JSON-LD includes required fields and excludes telephone/email', () => {
  const schema = buildEducationalOrganizationJsonLd('https://REPLACE-ME.netlify.app');
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'EducationalOrganization');
  assert.equal(schema.name, 'SMA Nusa Cendekia');
  assert.equal(schema.url, 'https://REPLACE-ME.netlify.app/');
  assert.deepEqual(schema.address, {
    '@type': 'PostalAddress',
    addressLocality: 'Pekalongan',
    addressRegion: 'Jawa Tengah',
    addressCountry: 'ID',
  });
  assert.equal('telephone' in schema, false);
  assert.equal('email' in schema, false);
});
