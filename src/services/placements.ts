import { supabase } from '../lib/supabase';
import { getOrganisationId } from '../lib/organisation';
import type { Database } from '../lib/database.types';

type PlacementInsert = Database['public']['Tables']['placements']['Insert'];
type PlacementUpdate = Database['public']['Tables']['placements']['Update'];

export const placementsService = {
  async getAll() {
    const { data, error } = await supabase
      .from('placements')
      .select(`
        *,
        candidate:candidate_id (id, full_name, email),
        job:job_id (id, title),
        company:company_id (id, name)
      `)
      .order('placement_date', { ascending: false });
    if (error) throw error;
    return data;
  },

  async create(placement: PlacementInsert) {
    const organisation_id = await getOrganisationId();
    const { data, error } = await supabase
      .from('placements')
      .insert([{ ...placement, organisation_id }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: PlacementUpdate) {
    const { data, error } = await supabase
      .from('placements')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('placements')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  // Fee totals per currency: amounts in different currencies are never added together.
  async getSummary() {
    const { data, error } = await supabase
      .from('placements')
      .select('fee_amount, fee_status, placement_date, currency');
    if (error) throw error;

    const byCurrency: Record<string, { total: number; paid: number; invoiced: number; pending: number }> = {};
    for (const p of data) {
      const fee = p.fee_amount ?? 0;
      const t = (byCurrency[p.currency] ??= { total: 0, paid: 0, invoiced: 0, pending: 0 });
      t.total += fee;
      if (p.fee_status === 'Paid') t.paid += fee;
      if (p.fee_status === 'Invoiced') t.invoiced += fee;
      if (p.fee_status === 'Pending') t.pending += fee;
    }

    const now = new Date();
    const thisMonth = data.filter(p => {
      const d = new Date(p.placement_date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    return { byCurrency, count: data.length, thisMonth };
  },
};