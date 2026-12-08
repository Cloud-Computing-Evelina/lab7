export const handler = async (event) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);

    const id = body.id || 'unknown';
    const rating = body.rating || '?';
    const text = body.text || '';
    const shortText = text.substring(0, 20);

    console.log(`${id}: ${rating}/5 ${shortText}`);
  }

  return { statusCode: 200 };
};
