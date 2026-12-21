import { useEffect } from "react";

import useReturnStore from "../../store/return.store";

import ReturnFilters from "../../components/returns/ReturnFilters";
import ReturnTable from "../../components/returns/ReturnTable";

const ReturnsPage = () => {
  const {
    loading,

    filteredReturns,

    search,
    status,
    type,

    fetchReturns,

    updateRequest,

    setFilters,

    filterReturns,
  } = useReturnStore();

  useEffect(() => {
    fetchReturns();
  }, []);

  useEffect(() => {
    filterReturns();
  }, [search, status, type]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold">Return Requests</h1>

        <p className="text-gray-500">Manage return and replacement requests</p>
      </div>

      {/* Filters */}

      <ReturnFilters
        search={search}
        status={status}
        type={type}
        onSearchChange={(value) =>
          setFilters({
            search: value,
          })
        }
        onStatusChange={(value) =>
          setFilters({
            status: value,
          })
        }
        onTypeChange={(value) =>
          setFilters({
            type: value,
          })
        }
      />

      {/* Table */}

      <ReturnTable returns={filteredReturns} onAction={updateRequest} />
    </div>
  );
};

export default ReturnsPage;
