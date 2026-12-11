import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth/admin';
import { deleteLead, updateLead } from '@/lib/leads/storage';
import { validateUpdateLeadPayload } from '@/lib/leads/validation';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const rawBody = await request.json();
    const validation = validateUpdateLeadPayload(rawBody);

    if (!validation.ok || !validation.data) {
      return NextResponse.json(
        { ok: false, message: 'Invalid update values.', errors: validation.errors },
        { status: 400 }
      );
    }

    const updated = await updateLead(id, validation.data);
    if (!updated) {
      return NextResponse.json(
        { ok: false, message: 'Lead not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, lead: updated });
  } catch (error) {
    console.error('Failed to update lead:', error);
    return NextResponse.json(
      { ok: false, message: 'Failed to update lead.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteLead(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, message: 'Lead not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to delete lead:', error);
    return NextResponse.json(
      { ok: false, message: 'Failed to delete lead.' },
      { status: 500 }
    );
  }
}
